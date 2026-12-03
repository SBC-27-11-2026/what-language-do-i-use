const ICONS = ["https://rustfoundation.org/wp-content/uploads/2024/07/cropped-rust-lang-logo-black-150x150.png", "https://upload.wikimedia.org/wikipedia/commons/1/19/C_Logo.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original", "https://s3.dualstack.us-east-2.amazonaws.com/pythondotorg-assets/media/community/logos/python-logo-only.png"];
const ICON_TIME = 10_000;
let icon_num = 0;
function changing_icon() {
	setInterval(() => {
        const ICON = document.getElementById("icon");
        if (!(ICON instanceof HTMLLinkElement)) {
            throw TypeError();
        }
        ICON.href = ICONS[++icon_num % 3]!;
	}, ICON_TIME);
}
const LANGUAGES = ["rust", "python", "c"];
const RANDOM_CHANGE_TIME = 10;
let language_num = 0;
function create_random_link() {
    const RANDOM = document.getElementById("random");
    if (RANDOM instanceof HTMLAnchorElement) {
        setInterval(() => {
            `https://sbc-27-11-2026.github.io/what-language-do-i-use/${RANDOM.href = LANGUAGES[++language_num % 3]!}/`;
        }, RANDOM_CHANGE_TIME);
    }
}

function main() {
    create_random_link();
	changing_icon();
}
main();
