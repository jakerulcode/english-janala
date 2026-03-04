// const createElements = (arr) => {

//     const createHtml = arr.map((el)=> `<span class="btn">${el}</span>`);
//     console.log(createHtml)
// }

// const synonyms = ['hello', 'hi', 'bye'];

// createElements(synonyms);

const createElements = (arr)=>{
    // console.log(arr)

    const htmlElement = arr.map((el)=>`<span class="btn">${el}</span>`);
    console.log(htmlElement)
}

const synonyms= ['hello','hi','bye'];

createElements(synonyms)