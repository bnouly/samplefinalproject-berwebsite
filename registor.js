// character to be escoped [.*+?^${}()|[\]\\]

function search() {
    let textToSearch = document.getElementById("text-to-search").value;
    let paragraph = document.getElementById("paragraph");
    textToSearch = textToSearch.replace(/[.*+?^${}()|[\]\\]/gi,"\\$&");

    let pattern = new RegExp(`${textToSearch}`, "gi");

    paragraph.innerHTML = paragraph.textContent.
    replace(pattern, match=> `<mark>${match}</mark>`)

}

/*-------share social media----*/

const link ='https://facebook.com/berhanumulat'// encodeURI(window.location.href);
const msg = encodeURIComponent('Hello, this message is yours');
const title = encodeURIComponent(document.querySelector('title').textContent);

console.log([link, msg, title]);

const fb = document.querySelector('.facebook');
fb.href = `https://facebook.com/share.php?u=${link}`;

const linkedIn = document.querySelector('.linkedin');
linkedIn.href = `https://linkedin.com/share.?url=${link}&text=${msg}`;

const twitter = document.querySelector('.twitter');
twitter.href = `https://twitter.com/share.?url=${link}&text=${msg}`;

const instagram = document.querySelector('.instagram');
instagram.href = `https://instagram.com/share.?url=${link}&title={title}`;



