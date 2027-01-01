// ==============================
// Build Mobile Sidebar from the desktop menu,
// so links only need to be changed in the <nav>
// ==============================
(function () {
    const nav = document.querySelector('header nav');
    if (!nav || document.getElementById('mobile-sidebar')) return;

    const label = el => el.textContent.replace(/\s+/g, ' ').trim();
    const create = (tag, className, text) => {
        const el = document.createElement(tag);
        el.className = className;
        if (text) el.textContent = text;
        return el;
    };
    const link = (href, text, className) => {
        const a = create('a', className + ' block hover:text-primary', text);
        a.href = href;
        return a;
    };
    const topClass = 'text-base font-semibold text-gray-900';

    const sidebar = create('div', 'fixed inset-0 z-50 invisible transition-all duration-300 xl:hidden');
    sidebar.id = 'mobile-sidebar';
    sidebar.setAttribute('role', 'dialog');
    sidebar.setAttribute('aria-modal', 'true');
    sidebar.setAttribute('aria-label', 'Menu');
    sidebar.innerHTML = `
        <div id="mobile-backdrop" class="fixed inset-0 bg-gray-900/50 opacity-0 transition-opacity duration-300"></div>
        <div id="sidebar-panel" data-lenis-prevent class="fixed inset-y-0 right-0 w-full max-w-xs translate-x-full overflow-y-auto bg-white p-4 shadow-2xl transition-transform duration-300 ease-in-out">
            <div class="flex items-center justify-between border-b border-gray-100 pb-4">
                <a href="index.html"><img src="assets/images/logo.webp" class="w-32" alt="The Mission Hospital"></a>
                <button type="button" id="mobile-menu-close" class="p-1 text-gray-500 hover:text-gray-800" aria-label="Close Menu"><i class="ti ti-x text-2xl"></i></button>
            </div>
            <div id="mobile-menu-items" class="mt-6 space-y-4"></div>
        </div>`;

    const items = sidebar.querySelector('#mobile-menu-items');
    items.append(link('index.html', 'Home', topClass));

    [...nav.children].forEach(item => {
        if (item.tagName === 'A') {
            items.append(link(item.getAttribute('href'), label(item), topClass));
            return;
        }

        const [parent, ...children] = item.querySelectorAll('a');
        if (!parent) return;
        const name = label(parent) || 'More';

        const toggle = create('button', 'mobile-mega-toggle flex w-full items-center justify-between text-left ' + topClass, name);
        toggle.type = 'button';
        toggle.append(create('i', 'accordion-arrow ti ti-chevron-down transition-transform duration-200'));

        const list = create('ul', 'mobile-mega-content max-h-0 space-y-3 overflow-hidden pl-3 transition-all duration-300 ease-in-out');
        const add = (href, text) => {
            const li = create('li', '');
            li.append(link(href, text, 'text-sm font-medium text-gray-700'));
            list.append(li);
        };
        if (parent.getAttribute('href') !== '#') add(parent.getAttribute('href'), 'All ' + name);
        children.forEach(a => add(a.getAttribute('href'), label(a)));

        const group = create('div', '');
        group.append(toggle, list);
        items.append(group);
    });

    document.body.append(sidebar);
})();


const mobileSidebar = document.getElementById('mobile-sidebar');
const sidebarPanel = document.getElementById('sidebar-panel');
const mobileBackdrop = document.getElementById('mobile-backdrop');

const openBtn = document.getElementById('mobile-menu-open');
const closeBtn = document.getElementById('mobile-menu-close');


// ==============================
// Open Sidebar
// ==============================
function openMenu() {
    mobileSidebar.classList.remove('invisible');

    setTimeout(() => {
        sidebarPanel.classList.remove('translate-x-full');

        mobileBackdrop.classList.remove('opacity-0');
        mobileBackdrop.classList.add('opacity-100');
    }, 20);
}



// ==============================
// Close Sidebar
// ==============================
function closeMenu() {
    sidebarPanel.classList.add('translate-x-full');

    mobileBackdrop.classList.remove('opacity-100');
    mobileBackdrop.classList.add('opacity-0');

    setTimeout(() => {
        mobileSidebar.classList.add('invisible');
    }, 300);
}


// ==============================
// Mobile Accordion
// ==============================
const megaToggles = document.querySelectorAll('.mobile-mega-toggle');

megaToggles.forEach(function (toggle) {

    toggle.addEventListener('click', function () {

        const currentContent = this.nextElementSibling;
        const currentArrow = this.querySelector('.accordion-arrow');

        const isOpen =
            currentContent.style.maxHeight &&
            currentContent.style.maxHeight !== '0px';


        // Close all other accordions
        megaToggles.forEach(function (otherToggle) {

            if (otherToggle !== toggle) {

                const otherContent =
                    otherToggle.nextElementSibling;

                const otherArrow =
                    otherToggle.querySelector('.accordion-arrow');


                otherContent.style.maxHeight = '0px';
                otherContent.style.marginTop = '0px';

                if (otherArrow) {
                    otherArrow.classList.remove('rotate-180');
                }
            }

        });


        // If current accordion is already open → close it
        if (isOpen) {

            currentContent.style.maxHeight = '0px';
            currentContent.style.marginTop = '0px';

            currentArrow.classList.remove('rotate-180');

        }

        // Otherwise → open it
        else {

            const marginTop = 16;

            currentContent.style.marginTop =
                marginTop + 'px';

            currentContent.style.maxHeight =
                (currentContent.scrollHeight + marginTop) + 'px';

            currentArrow.classList.add('rotate-180');
        }

    });

});


// ==============================
// Event Listeners
// ==============================
if (openBtn) {
    openBtn.addEventListener('click', openMenu);
}

if (closeBtn) {
    closeBtn.addEventListener('click', closeMenu);
}

if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', closeMenu);
}