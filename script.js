const quote = document.getElementById('quote');
const author = document.getElementById('author');
const message = document.getElementById('message');
const quoteId = document.getElementById('quoteId');
const newQuoteBtn = document.getElementById('newQuoteBtn');

/* Fetching Quote from API */
async function getQuote(){
    const response = await fetch("https://dummyjson.com/quotes/random");
    if(!response.ok){
        throw new Error("Quote Not Found");
    }
    return await response.json();
}

async function showQuote(){
    newQuoteBtn.disabled=true;
    message.classList.remove("error");
    message.textContent = "Loading...";
    try{
        const result = await getQuote();
        quoteId.textContent = result.id;
        quote.textContent = result.quote;
        author.textContent = result.author;
        message.textContent="";
    }
    catch (error){
        message.classList.add("error");
        message.textContent=error.message;
    }
    finally{
        newQuoteBtn.disabled=false;
    }
}

/* New Quote on Page Load */
window.addEventListener("load",()=>{
   showQuote();
});

/* New Quote on Button Click */
newQuoteBtn.addEventListener("click",()=>{
   showQuote();
});

