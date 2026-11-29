const ICONS = ["https://rustfoundation.org/wp-content/uploads/2024/07/cropped-rust-lang-logo-black-150x150.png", "https://upload.wikimedia.org/wikipedia/commons/1/19/C_Logo.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original", "https://s3.dualstack.us-east-2.amazonaws.com/pythondotorg-assets/media/community/logos/python-logo-only.png"];
const ICON_TIME = 10_000;
let icon_num = 0;
function changing_icon() {
	setInterval(() => {
        const icon = document.getElementById("icon");
        if (!(icon instanceof HTMLLinkElement)) {
            throw TypeError();
        }
        icon.href = ICONS[++icon_num % 3]!;
	}, ICON_TIME);
}

function main() {
	changing_icon();
}
main();
