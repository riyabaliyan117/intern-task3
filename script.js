const STORAGE_KEY = "estateEaseSubmissions";

const properties = [
    {
        id: 1,
        type: "Villa",
        name: "Luxury Sky Villa",
        location: "Gurgaon",
        price: 24000000,
        priceLabel: "₹2.40 Cr",
        beds: 4,
        baths: 4,
        area: "3,200 sq.ft.",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=84"
    },

    {
        id: 2,
        type: "Independent Home",
        name: "Modern Family Home",
        location: "Noida",
        price: 12500000,
        priceLabel: "₹1.25 Cr",
        beds: 3,
        baths: 3,
        area: "2,100 sq.ft.",
        image: "https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=900&q=84"
    },

    {
        id: 3,
        type: "Apartment",
        name: "Premium City Apartment",
        location: "Delhi",
        price: 9500000,
        priceLabel: "₹95 Lakh",
        beds: 3,
        baths: 2,
        area: "1,650 sq.ft.",
        image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=84"
    },

    {
        id: 4,
        type: "Villa",
        name: "Green Valley Villa",
        location: "Greater Noida",
        price: 18000000,
        priceLabel: "₹1.80 Cr",
        beds: 4,
        baths: 4,
        area: "2,800 sq.ft.",
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=84"
    },

    {
        id: 5,
        type: "Apartment",
        name: "Urban Heights",
        location: "Ghaziabad",
        price: 7800000,
        priceLabel: "₹78 Lakh",
        beds: 3,
        baths: 2,
        area: "1,500 sq.ft.",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=84"
    },

    {
        id: 6,
        type: "Studio",
        name: "Modern Studio",
        location: "Gurgaon",
        price: 6200000,
        priceLabel: "₹62 Lakh",
        beds: 1,
        baths: 1,
        area: "850 sq.ft.",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=84"
    },

    {
        id: 7,
        type: "Independent Home",
        name: "Elegant Family Residence",
        location: "Pune",
        price: 14500000,
        priceLabel: "₹1.45 Cr",
        beds: 4,
        baths: 3,
        area: "2,600 sq.ft.",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=84"
    },

    {
        id: 8,
        type: "Apartment",
        name: "Premium Riverside Apartment",
        location: "Bangalore",
        price: 16500000,
        priceLabel: "₹1.65 Cr",
        beds: 3,
        baths: 3,
        area: "2,000 sq.ft.",
        image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=84"
    }
];


function getSubmissions() {

    try {

        const raw = localStorage.getItem(STORAGE_KEY);

        const parsed = raw ? JSON.parse(raw) : [];

        return Array.isArray(parsed) ? parsed : [];

    } catch {

        return [];

    }

}


function saveSubmissions(items) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(items)
    );

}


function propertyCard(property) {

    const card = document.createElement("article");

    card.className = "property-card";

    card.innerHTML = `
        <div class="property-image">

            <img
                src="${property.image}"
                alt="${property.name}, ${property.location}"
            >

            <span class="badge">
                FOR SALE
            </span>

        </div>

        <div class="card-body">

            <div class="card-top">

                <div>

                    <h3>
                        ${property.name}
                    </h3>

                    <div class="location">
                        ⌖ ${property.location}
                    </div>

                </div>

                <div class="price">
                    ${property.priceLabel}
                </div>

            </div>

            <div class="meta">

                <span>
                    ${property.beds} Beds
                </span>

                <span>
                    ${property.baths} Baths
                </span>

                <span>
                    ${property.area}
                </span>

            </div>

            <div class="card-actions">

                <a
                    class="btn btn-outline"
                    href="about.html"
                >
                    View Details
                </a>

                <a
                    class="btn btn-primary"
                    href="contact.html?property=${encodeURIComponent(property.name)}"
                >
                    Enquire Now
                </a>

            </div>

        </div>
    `;

    return card;

}


function renderProperties(list, container) {

    container.textContent = "";

    if (!list.length) {

        const empty = document.createElement("p");

        empty.className = "no-results";

        empty.textContent =
            "No properties match those filters. Try widening your search.";

        container.append(empty);

        return;

    }

    list.forEach(property => {

        container.append(
            propertyCard(property)
        );

    });

}


function setupPropertyGrid() {

    const grid = document.querySelector(
        "[data-property-grid]"
    );

    if (!grid) {
        return;
    }

    const featured =
        grid.dataset.featured === "true";

    renderProperties(
        featured
            ? properties.slice(0, 6)
            : properties,
        grid
    );

    const form =
        document.querySelector("#propertyFilters");

    if (!form) {
        return;
    }

    form.addEventListener("submit", event => {

        event.preventDefault();

        const data = new FormData(form);

        const location =
            (data.get("location") || "")
                .toString()
                .trim()
                .toLowerCase();

        const type =
            (data.get("type") || "")
                .toString();

        const min =
            Number(data.get("min") || 0);

        const max =
            Number(data.get("max") || Infinity);

        const beds =
            Number(data.get("beds") || 0);

        const filtered = properties.filter(property =>

            (!location ||
                property.location
                    .toLowerCase()
                    .includes(location)
            )

            &&

            (!type ||
                property.type === type
            )

            &&

            property.price >= min

            &&

            property.price <= max

            &&

            (!beds ||
                property.beds >= beds
            )

        );

        renderProperties(
            filtered,
            grid
        );

        const count =
            document.querySelector(
                "[data-result-count]"
            );

        if (count) {

            count.textContent =
                `Showing ${filtered.length} of ${properties.length} properties`;

        }

    });


    form.addEventListener("reset", () => {

        setTimeout(() => {

            renderProperties(
                properties,
                grid
            );

            const count =
                document.querySelector(
                    "[data-result-count]"
                );

            if (count) {

                count.textContent =
                    `Showing ${properties.length} of ${properties.length} properties`;

            }

        }, 0);

    });

}


function setupSearch() {

    const form =
        document.querySelector("#homeSearch");

    if (!form) {
        return;
    }

    form.addEventListener("submit", event => {

        event.preventDefault();

        const location =
            form.location.value;

        const type =
            form.type.value;

        window.location.href =
            `properties.html?location=${encodeURIComponent(location)}&type=${encodeURIComponent(type)}`;

    });

}


function setError(input, message) {

    const error =
        document.querySelector(
            `[data-error-for="${input.id}"]`
        );

    input.classList.add("invalid");

    if (error) {
        error.textContent = message;
    }

}


function clearError(input) {

    const error =
        document.querySelector(
            `[data-error-for="${input.id}"]`
        );

    input.classList.remove("invalid");

    if (error) {
        error.textContent = "";
    }

}


function setupContact() {

    const form =
        document.querySelector("#contactForm");

    if (!form) {
        return;
    }

    const params =
        new URLSearchParams(location.search);

    const property =
        params.get("property");

    if (property && form.property) {
        form.property.value = property;
    }


    [
        "name",
        "email",
        "message"
    ].forEach(id => {

        const input = form[id];

        input.addEventListener(
            "input",
            () => {

                if (
                    id === "name" &&
                    input.value.trim().length < 2
                ) {

                    setError(
                        input,
                        "Please enter a valid name."
                    );

                }

                else if (
                    id === "email" &&
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                        input.value.trim()
                    )
                ) {

                    setError(
                        input,
                        "Please enter a valid email address."
                    );

                }

                else if (
                    id === "message" &&
                    input.value.trim().length < 10
                ) {

                    setError(
                        input,
                        "Message must contain at least 10 characters."
                    );

                }

                else {

                    clearError(input);

                }

            }
        );

    });


    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            let valid = true;

            const name = form.name;
            const email = form.email;
            const message = form.message;


            if (
                name.value.trim().length < 2
            ) {

                setError(
                    name,
                    "Please enter a valid name."
                );

                valid = false;

            }

            else {

                clearError(name);

            }


            if (
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                    email.value.trim()
                )
            ) {

                setError(
                    email,
                    "Please enter a valid email address."
                );

                valid = false;

            }

            else {

                clearError(email);

            }


            if (
                message.value.trim().length < 10
            ) {

                setError(
                    message,
                    "Message must contain at least 10 characters."
                );

                valid = false;

            }

            else {

                clearError(message);

            }


            if (!valid) {
                return;
            }


            const submission = {

                id: Date.now(),

                name:
                    name.value.trim(),

                email:
                    email.value.trim(),

                property:
                    form.property.value ||
                    "General property enquiry",

                message:
                    message.value.trim(),

                date:
                    new Date().toLocaleString(
                        "en-IN",
                        {
                            dateStyle: "long",
                            timeStyle: "short"
                        }
                    )

            };


            saveSubmissions(
                [
                    ...getSubmissions(),
                    submission
                ]
            );


            form.reset();


            if (property && form.property) {
                form.property.value = property;
            }


            const success =
                document.querySelector(
                    "[data-success]"
                );

            if (success) {

                success.hidden = false;

                setTimeout(
                    () => success.hidden = true,
                    5500
                );

            }

        }
    );

}


function setupSubmissions() {

    const grid =
        document.querySelector(
            "[data-submission-grid]"
        );

    if (!grid) {
        return;
    }


    const count =
        document.querySelector(
            "[data-count]"
        );

    const clear =
        document.querySelector(
            "#clearAll"
        );


    function render() {

        const items =
            getSubmissions();


        if (count) {

            count.textContent =
                `Total Inquiries: ${items.length}`;

        }


        grid.textContent = "";


        if (!items.length) {

            grid.innerHTML = `
                <div
                    class="empty-state"
                    style="grid-column:1/-1"
                >

                    <div class="icon">
                        ⌂
                    </div>

                    <h3>
                        No Property Inquiries Yet
                    </h3>

                    <p>
                        When visitors submit an inquiry,
                        their messages will appear here.
                    </p>

                    <a
                        class="btn btn-primary"
                        href="properties.html"
                    >
                        Browse Properties
                    </a>

                </div>
            `;

            return;

        }


        items
            .slice()
            .reverse()
            .forEach(item => {

                const card =
                    document.createElement("article");

                card.className =
                    "submission-card";


                const title =
                    document.createElement("h3");

                title.textContent =
                    item.name;


                const email =
                    document.createElement("div");

                email.className =
                    "submission-email";

                email.textContent =
                    item.email;


                const dl =
                    document.createElement("dl");


                [
                    [
                        "Property Interested In",
                        item.property
                    ],

                    [
                        "Message",
                        item.message
                    ],

                    [
                        "Submitted",
                        item.date
                    ]

                ].forEach(
                    ([term, value]) => {

                        const dt =
                            document.createElement("dt");

                        dt.textContent =
                            term;


                        const dd =
                            document.createElement("dd");

                        dd.textContent =
                            value;


                        dl.append(
                            dt,
                            dd
                        );

                    }
                );


                const del =
                    document.createElement("button");

                del.className =
                    "delete-btn";

                del.type =
                    "button";

                del.textContent =
                    "Delete Inquiry";


                del.addEventListener(
                    "click",
                    () => {

                        if (
                            confirm(
                                "Are you sure you want to delete this inquiry?"
                            )
                        ) {

                            saveSubmissions(
                                getSubmissions()
                                    .filter(
                                        x => x.id !== item.id
                                    )
                            );

                            render();

                        }

                    }
                );


                card.append(
                    title,
                    email,
                    dl,
                    del
                );

                grid.append(card);

            });

    }


    if (clear) {

        clear.addEventListener(
            "click",
            () => {

                if (
                    getSubmissions().length &&
                    confirm(
                        "Are you sure you want to delete all inquiries?"
                    )
                ) {

                    localStorage.removeItem(
                        STORAGE_KEY
                    );

                    render();

                }

            }
        );

    }


    render();

}


function setupNav() {

    const toggle =
        document.querySelector(
            ".menu-toggle"
        );

    const links =
        document.querySelector(
            ".nav-links"
        );


    if (toggle && links) {

        toggle.addEventListener(
            "click",
            () => links.classList.toggle("open")
        );

    }


    document
        .querySelectorAll(".nav-links a")
        .forEach(
            link => {

                link.addEventListener(
                    "click",
                    () => links?.classList.remove("open")
                );

            }
        );

}


function init() {

    setupNav();

    setupPropertyGrid();

    setupSearch();

    setupContact();

    setupSubmissions();


    const params =
        new URLSearchParams(
            location.search
        );


    const form =
        document.querySelector(
            "#propertyFilters"
        );


    if (
        form &&
        (
            params.get("location") ||
            params.get("type")
        )
    ) {

        form.location.value =
            params.get("location") || "";

        form.type.value =
            params.get("type") || "";

        form.dispatchEvent(
            new Event("submit")
        );

    }

}


document.addEventListener(
    "DOMContentLoaded",
    init
);