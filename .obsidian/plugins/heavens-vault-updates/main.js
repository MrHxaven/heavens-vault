// "Hey, there's an update! Want to update the vault?"
// Reads vault-files.json (version, news, a fingerprint per file) from the vault's public page. Sends nothing. Changes nothing without a yes.
const { Modal, Notice, Plugin, requestUrl, normalizePath, moment } = require("obsidian");

const Source = "https://raw.githubusercontent.com/MrHxaven/heavens-vault/main/";
const List = "vault-files.json";
const Kept = "My Work/before-update/";

const number = (version) => Number(String(version).replace(/\D/g, "")) || 0;
// only plain places inside the vault, never the person's own files
const safe = (path) => typeof path === "string" && path !== "" && !/^[\\/]|\\|:|(^|\/)\.\.?(\/|$)/.test(path) && !/^(My Corrections\.md$|My Work\/|\.git\/)/i.test(path);

async function fingerprint(data) {
	const hash = await crypto.subtle.digest("SHA-256", data);
	return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

class Ask extends Modal {
	constructor(app, plugin, list, mine) { super(app); this.plugin = plugin; this.list = list; this.mine = mine; }

	onOpen() {
		this.modalEl.addClass("heavens-update");
		this.contentEl.createDiv({ cls: "hv-sky" }).createDiv({ cls: "hv-cat" });
		this.body = this.contentEl.createDiv({ cls: "hv-body" });
		this.ask();
	}

	head(title, line) {
		this.body.empty();
		this.titleEl.setText(title); // hidden, for screen readers
		this.body.createEl("h2", { text: title });
		return this.body.createEl("p", { cls: "hv-ask", text: line });
	}

	ask(wrong) {
		this.busy = false;
		this.head("Hey, there's an update!", "Want to update the vault?");
		const version = this.body.createDiv({ cls: "hv-version" });
		if (this.mine !== "v0") version.append(this.mine, " \u2192 ");
		version.createEl("b", { text: String(this.list.version) });
		const news = this.body.createEl("ul", { cls: "hv-news" });
		for (const line of this.list.news || []) news.createEl("li", { text: String(line) });
		if (wrong) this.body.createEl("p", { cls: "hv-wrong", text: "That did not work: " + wrong });
		this.body.createEl("p", { cls: "hv-safe", text: "Your own notes stay. Changed one of Heaven's notes? Your version is saved in My Work/before-update first." });
		this.buttons([wrong ? "Try again" : "Update the vault", () => this.work()], ["Later", () => this.close()]);
	}

	buttons(...all) {
		const row = this.body.createDiv({ cls: "hv-buttons" });
		all.forEach(([text, click], i) => {
			const button = row.createEl("button", { text, cls: i ? "" : "hv-yes" });
			button.onclick = click;
			if (!i) button.focus();
		});
	}

	async work() {
		this.busy = true;
		this.head("Updating", "The moon is full when it's done.");
		const row = this.body.createDiv({ cls: "hv-work" }), moon = row.createDiv({ cls: "hv-moon" }), count = row.createDiv({ cls: "hv-count", text: "Looking at your files" });
		try {
			const kept = await this.plugin.update(this.list, (done, all) => { moon.style.setProperty("--hv-done", done / all); count.setText(`${done} of ${all} files`); });
			moon.style.setProperty("--hv-done", 1);
			this.busy = false;
			this.head("You're up to date", `Heaven's Vault is now ${this.list.version}. Close and open Obsidian to see all of it.`);
			this.body.createDiv({ cls: "hv-work" }).append(moon, count);
			count.setText(kept ? `${kept} of your changed files ${kept === 1 ? "is" : "are"} saved in My Work/before-update` : "Your own notes are just as they were");
			this.buttons(["See what's new", () => { this.close(); this.app.workspace.openLinkText("What's New", "", false); }], ["Close", () => this.close()]);
		} catch (problem) {
			console.error(problem);
			this.ask(problem.message);
		}
	}

	close() { if (!this.busy) super.close(); } // not while files are being written
	onClose() { this.contentEl.empty(); }
}

module.exports = class VaultUpdates extends Plugin {
	onload() {
		this.addCommand({ id: "check", name: "Is there an update?", callback: () => this.check(true) });
		this.app.workspace.onLayoutReady(() => {
			if (!this.app.workspace.getActiveFile()) this.app.workspace.openLinkText("000 Home", "", false);
			this.check(false);
		});
	}

	async mine() {
		try { return JSON.parse(await this.app.vault.adapter.read(List)); } catch { return { version: "v0", files: {} }; }
	}

	async check(asked) {
		if (this.busy) return;
		this.busy = true; // never two windows
		try {
			const list = (await requestUrl({ url: Source + List + "?t=" + Date.now() })).json;
			const mine = (await this.mine()).version;
			if (number(list.version) > number(mine)) { if (!document.querySelector(".heavens-update")) new Ask(this.app, this, list, mine).open(); }
			else if (asked) new Notice("You already have the newest version.");
		} catch (problem) {
			if (asked) new Notice("Could not look for an update. Are you online?"); // at start-up: stay quiet
		} finally {
			this.busy = false;
		}
	}

	// everything is downloaded and checked first; only then is the vault changed
	async update(list, progress) {
		const disk = this.app.vault.adapter, old = (await this.mine()).files, fresh = [], names = Object.keys(list.files);
		if (!names.length || !names.every(safe)) throw new Error("the list of files looks wrong");
		const todo = [];
		for (const path of names) {
			const now = (await disk.exists(path)) ? await fingerprint(await disk.readBinary(path)) : null;
			if (now === list.files[path]) continue;
			if (path.startsWith(".obsidian/") && now && old[path] && now !== old[path]) continue; // their own look and settings
			if (now && old[path] === list.files[path]) continue; // only they changed it, there is nothing new for it
			todo.push([path, now]);
		}
		for (const [path, now] of todo) {
			const data = (await requestUrl({ url: Source + path.split("/").map(encodeURIComponent).join("/") + "?v=" + list.files[path].slice(0, 12) })).arrayBuffer;
			if ((await fingerprint(data)) !== list.files[path]) throw new Error("a file came in wrong, try again in a few minutes (" + path + ")");
			fresh.push([path, now, data]);
			progress(fresh.length, todo.length);
		}
		const stamp = Kept + moment().format("YYYY-MM-DD HH-mm-ss") + "/";
		let kept = 0;
		const write = async (path, data) => {
			const folder = path.split("/").slice(0, -1).join("/");
			if (folder && !(await disk.exists(folder))) await disk.mkdir(folder);
			await disk.writeBinary(normalizePath(path), data);
		};
		for (const [path, now, data] of fresh) {
			if (now && now !== old[path]) { await write(stamp + path, await disk.readBinary(path)); kept++; }
			await write(path, data);
		}
		for (const path of Object.keys(old)) { // pages Heaven took out: to the vault's own trash, unless this person changed them
			if (list.files[path] || !safe(path) || !(await disk.exists(path))) continue;
			if ((await fingerprint(await disk.readBinary(path))) === old[path]) await disk.trashLocal(path);
		}
		await disk.write(List, JSON.stringify(list)); // last: a stopped update simply asks again
		return kept;
	}
};
