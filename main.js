

class Menu {
    constructor(src, alt, title, text, price, parentSelector) {
        this.src = arc 
        this.alt = alt
        this.title = title
        this.text = text
        this.price = price
        this.parentSelector = document.querySelector(parentSelector)
    }

    render() {
        const element = document.createElement('div')

        element.innerHTML = `
        <img src="${this.src}" alt="${this.alt}">
        <h3>${this.title}</h3>
        <p>${this.text}</p>
        <span>${this.price}</span>
        `
        this.parentSelector.append(element)

    }
}

const offers = [
    {
        src: "burger.jpg",
        alt: "menu-1",
        title: "burger",
        text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ab nisi doloribus soluta ducimus porro quae amet rem hic quas dolorem.",
        price: '20 000 sum',
    },

    {
        src: "lavash.jpg",
        alt: "menu-2",
        title: "lavash",
        text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ab nisi doloribus soluta ducimus porro quae amet rem hic quas dolorem.",
        price: '32 000 sum',
    },

    {
        src: "xot dog.jpg",
        alt: "menu-3",
        title: "xot dog",
        text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ab nisi doloribus soluta ducimus porro quae amet rem hic quas dolorem.",
        price: '25 000 sum',
    },
]

offers.forEach((offer) => {
    const{src, alt, title, text, price} = offer
    new Menu(src, alt, title, text, price, '.menu').render()
})