const thelastModified = document.getElementById("lastmodified");


// thelastModified.textContent = 'bone';
// const today = new Date();
thelastModified.innerHTML = `Last Modified <span class="highlight">${new Intl.DateTimeFormat(
	"en-US",
	{
		dateStyle: "long", timeStyle:"medium"
        // dateStyle & timeStyle can either be full, long,medium, or short
	}
).format(new Date(document.lastModified))}</span>`;
// thelastModified.textContent = today