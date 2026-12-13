
// Left-to-right isolate. A symbol that ends in punctuation ("L.L.") would
// otherwise have its last dot moved to the other side in Arabic (RTL) text,
// showing ".600,000L.L"; isolating the price keeps it in order.
const LTR = (text) => `⁦${text}⁩`;

export const convertPrice = (price, currencySymbol) => {
    let finalformat;
    if (currencySymbol == "$") {
        if (price % 1 === 0) {//if full number like 2 3 4..
            finalformat = `${price.toLocaleString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${currencySymbol}`;
        } else {
            finalformat = `${price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${currencySymbol}`;

        }
    } else {
        finalformat = `${price.toLocaleString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}${currencySymbol}`
    }
    return /[.]$/.test(currencySymbol || "") ? LTR(finalformat) : finalformat
};
