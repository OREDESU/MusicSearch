let songs = JSON.parse(localStorage.getItem("songs")) || [];

// 保存
function save() {
    localStorage.setItem("songs", JSON.stringify(songs));
}

// 画面切り替え
function show(scene) {
    document.querySelectorAll(".scene").forEach(el =>
        el.classList.remove("active")
    );

    if (scene === "home") {
        document.getElementById("home").classList.add("active");
    }

    if (scene === "add") {
        document.getElementById("add").classList.add("active");
    }

    if (scene === "list") {
        document.getElementById("listScene").classList.add("active");
        render();
        renderArtists();
    }

    if (scene === "random") {
        document.getElementById("random").classList.add("active");
    }
}

// 曲追加
function addSong() {
    const title = document.getElementById("title").value.trim();
    const artist = document.getElementById("artist").value.trim();

    if (!title || !artist) return;

    songs.push({ title, artist, fav: false });
    save();

    document.getElementById("title").value = "";
    document.getElementById("artist").value = "";
}

// 削除（確認付き）
function deleteSong(index) {
    if (!confirm("削除する？")) return;

    songs.splice(index, 1);
    save();
    render();
    renderArtists();
}

// お気に入り
function toggleFav(index) {
    songs[index].fav = !songs[index].fav;
    save();
    render();
}

// 表示
function render(list = songs) {
    const el = document.getElementById("list");
    if (!el) return;

    el.innerHTML = "";

    list.forEach((song, index) => {
        const div = document.createElement("div");
        div.className = "song";

        div.innerHTML = `
      <div class="song-info">
        <b>${song.title}</b><br>${song.artist}
      </div>
      <div class="song-actions">
        <button class="fav-btn ${song.fav ? 'fav' : ''}" onclick="toggleFav(${index})">★</button>
        <button class="delete-btn" onclick="deleteSong(${index})">削除</button>
      </div>
    `;

        el.appendChild(div);
    });
}

// 作曲者一覧
function renderArtists() {
    const el = document.getElementById("artistList");
    if (!el) return;

    el.innerHTML = "";

    const unique = [...new Set(songs.map(s => s.artist))];

    unique.forEach(a => {
        const btn = document.createElement("button");
        btn.innerText = a;
        btn.onclick = () => render(songs.filter(s => s.artist === a));
        el.appendChild(btn);
    });
}

// 折りたたみ
function toggleArtists() {
    const el = document.getElementById("artistList");
    el.classList.toggle("hidden");
}

// 検索（ひらがな対応）
function normalize(str) {
    return str
        .toLowerCase()
        .normalize("NFKC")
        .replace(/[ぁ-ん]/g, s =>
            String.fromCharCode(s.charCodeAt(0) + 0x60)
        );
}

function searchSongs() {
    const input = document.getElementById("search");
    if (!input) return;

    const q = normalize(input.value);

    const filtered = songs.filter(s =>
        normalize(s.title).includes(q) ||
        normalize(s.artist).includes(q)
    );

    render(filtered);
}

// ルーレット演出
function spin(list) {
    if (list.length === 0) return;

    let count = 0;
    const resultEl = document.getElementById("result");

    const interval = setInterval(() => {
        const rand = list[Math.floor(Math.random() * list.length)];

        resultEl.innerHTML = `
      <div class="result-box">
        <div class="result-title">${rand.title}</div>
        <div class="result-artist">${rand.artist}</div>
      </div>
    `;

        count++;
        if (count > 10) clearInterval(interval);
    }, 30);
}
// 全曲
function rouletteAll() {
    spin(songs);
}

// お気に入り
function rouletteFav() {
    const favSongs = songs.filter(s => s.fav);

    if (favSongs.length === 0) {
        alert("お気に入りがないよ！");
        return;
    }

    spin(favSongs);
}

// 初期化（ここ重要）
window.onload = () => {
    show("home");
};