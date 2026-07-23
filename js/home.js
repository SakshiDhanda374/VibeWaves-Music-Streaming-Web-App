// ==========================
// User Data
// ==========================

const user = JSON.parse(localStorage.getItem("vibewavesUser"));

if(!user){

    window.location.href = "login.html";

}

const profileName = document.getElementById("profileName");
const welcomeUser = document.getElementById("welcomeUser");
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");

profileName.innerText = user.username;
welcomeUser.innerText = user.username;
userName.innerText = "Username : " + user.username;
userEmail.innerText = "Email : " + user.email;


// ==========================
// Sidebar Dropdown
// ==========================

const menuTitles = document.querySelectorAll(".menu-title");

menuTitles.forEach(function(menu){

    menu.addEventListener("click",function(){

        const submenu = this.nextElementSibling;

        submenu.classList.toggle("show");

    });

});


// ==========================
// Logout
// ==========================

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click",function(){

    localStorage.removeItem("vibewavesUser");

    window.location.href = "login.html";

});


// ==========================
// Elements
// ==========================

const searchInput = document.getElementById("searchInput");

const favoriteList = document.getElementById("favoriteList");

const recentList = document.getElementById("recentList");

const playlistList = document.getElementById("playlistList");

const playlistName = document.getElementById("playlistName");

const songCheckboxList = document.getElementById("songCheckboxList");

const createPlaylistBtn = document.getElementById("createPlaylistBtn");

const dropdownBtn = document.getElementById("dropdownBtn");

const dropdownContent = document.getElementById("songCheckboxList");

const favoriteButtons = document.querySelectorAll(".favorite-btn");
const songCards = document.querySelectorAll(".song-card");


// ==========================
// Arrays
// ==========================

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

let recentSongs = JSON.parse(localStorage.getItem("recentSongs")) || [];

let playlists = JSON.parse(localStorage.getItem("playlists")) || [];
// ==========================
// Search Songs
// ==========================

searchInput.addEventListener("keyup",function(){

    const value = searchInput.value.toLowerCase();

    songCards.forEach(function(card){

        const title = card.querySelector("h3").innerText.toLowerCase();

        const artist = card.querySelector("p").innerText.toLowerCase();

        if(title.includes(value) || artist.includes(value)){

            card.style.display = "block";

        }

        else{

            card.style.display = "none";

        }

    });

});


// ==========================
// Show Favorites
// ==========================

function showFavorites(){

    favoriteList.innerHTML = "";

    if(favorites.length === 0){

        const li = document.createElement("li");

        li.innerText = "No favorite songs yet.";

        favoriteList.appendChild(li);

        return;

    }

    favorites.forEach(function(song){

        if(!song){
            return;
        }

        const li = document.createElement("li");

        li.innerText = song.title;

        favoriteList.appendChild(li);

    });

}

// ==========================
// Favorite Button
// ==========================

favoriteButtons.forEach(function(button){

    const id = Number(button.dataset.id);

    const icon = button.querySelector("i");

    if(favorites.some(function(song){

        return song.id === id;

    })){

        button.classList.add("active");

        icon.classList.remove("fa-regular");

        icon.classList.add("fa-solid");

    }

    button.addEventListener("click",function(event){

        event.stopPropagation();

        const song = songs.find(function(item){

            return item.id === id;

        });

        const index = favorites.findIndex(function(item){

            return item.id === id;

        });

        if(index === -1){

            favorites.push(song);

            button.classList.add("active");

            icon.classList.remove("fa-regular");

            icon.classList.add("fa-solid");

        }

        else{

            favorites.splice(index,1);

            button.classList.remove("active");

            icon.classList.remove("fa-solid");

            icon.classList.add("fa-regular");

        }

        localStorage.setItem("favorites",JSON.stringify(favorites));

        showFavorites();

    });

});

// ==========================
// Show Recently Played
// ==========================

function showRecentSongs(){

    recentList.innerHTML = "";

    if(recentSongs.length === 0){

        const li = document.createElement("li");

        li.innerText = "No recently played songs.";

        recentList.appendChild(li);

        return;

    }

    recentSongs.forEach(function(song){

        if(!song){
            return;
        }

        const li = document.createElement("li");

        li.innerText = song.title;

        recentList.appendChild(li);

    });

}


// ==========================
// Update Recently Played
// ==========================

function addRecentSong(id){

    const song = songs.find(function(item){

        return item.id === id;

    });

    if(!song){
        return;
    }

    recentSongs = recentSongs.filter(function(item){

        return item && item.id !== id;

    });

    recentSongs.unshift(song);

    if(recentSongs.length > 8){

        recentSongs.pop();

    }

    localStorage.setItem("recentSongs",JSON.stringify(recentSongs));

    showRecentSongs();

}

// ==========================
// Show Playlist
// ==========================

function showPlaylists(){

    playlistList.innerHTML = "";

    if(playlists.length === 0){

        const li = document.createElement("li");

        li.innerText = "No playlists created yet.";

        playlistList.appendChild(li);

        return;

    }

    playlists.forEach(function(item,index){

        const li = document.createElement("li");

        const playlistSongs = item.songs || (item.song ? [item.song] : []);

        const songNames = playlistSongs.map(function(song){

    return "<li>" + song.title + "</li>";

}).join("");

li.innerHTML =

'<div class="playlist-item">' +

'<h4>' + item.name + ' (' + playlistSongs.length + ' Songs)</h4>' +

'<ul class="playlist-song-list">' +

songNames +

'</ul>' +

'<button class="delete-playlist" data-index="' + index + '">' +

'<i class="fa-solid fa-trash"></i> Delete' +

'</button>' +

'</div>';

        playlistList.appendChild(li);

    });

    deletePlaylist();

}


// ==========================
// Create Playlist
// ==========================

createPlaylistBtn.addEventListener("click",function(){

    const name = playlistName.value.trim();

    if(name === ""){

        alert("Enter Playlist Name");

        return;

    }

    const checkedSongs = document.querySelectorAll(
        "#songCheckboxList input:checked"
    );

    if(checkedSongs.length === 0){

        alert("Select at least one song");

        return;

    }

    const selectedSongs = [];

    checkedSongs.forEach(function(item){

        const id = Number(item.value);

        const song = songs.find(function(songItem){

            return songItem.id === id;

        });

        if(song){

            selectedSongs.push(song);

        }

    });

    let existingPlaylist = playlists.find(function(item){

        return item.name.toLowerCase() === name.toLowerCase();

    });

    if(existingPlaylist){

        selectedSongs.forEach(function(song){

            const alreadyExists = existingPlaylist.songs.some(function(item){

                return item.id === song.id;

            });

            if(!alreadyExists){

                existingPlaylist.songs.push(song);

            }

        });

    }else{

        playlists.push({

            name:name,

            songs:selectedSongs

        });

    }

    localStorage.setItem("playlists",JSON.stringify(playlists));

    showPlaylists();

    playlistName.value = "";

    document.querySelectorAll(
        "#songCheckboxList input"
    ).forEach(function(item){

        item.checked = false;

    });

});

//=====================
// Delete Playlist
// ==========================

function deletePlaylist(){

    const deleteButtons =
    document.querySelectorAll(".delete-playlist");

    deleteButtons.forEach(function(button){

        button.addEventListener("click",function(){

            const index = Number(this.dataset.index);

            playlists.splice(index,1);

            localStorage.setItem(
                "playlists",
                JSON.stringify(playlists)
            );

            showPlaylists();

        });

    });

}


// ==========================
// Fill Song Select
// ==========================

songs.forEach(function(song){

    const label = document.createElement("label");

    label.className = "song-checkbox-item";

    label.innerHTML =
    '<input type="checkbox" value="' + song.id + '"> ' +
    song.title + " - " + song.artist;

    songCheckboxList.appendChild(label);

});


// ==========================
// First Load
// ==========================

showFavorites();

showRecentSongs();

showPlaylists();


// ==========================
// Custom Dropdown
// ==========================

dropdownBtn.addEventListener("click",function(event){

    event.stopPropagation();

    dropdownContent.classList.toggle("show");

});

document.addEventListener("click",function(event){

    if(!event.target.closest(".custom-dropdown")){

        dropdownContent.classList.remove("show");

    }

});
