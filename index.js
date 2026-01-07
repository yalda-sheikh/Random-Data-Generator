let state = {
    records: [],
    history: [],
    displayMode: 'table',
    currentPage: 1,
    perPage: 20,
    constraints: {
      minLength: 3,
      maxLength: 10,
      allowUppercase: true,
      allowNumbers: false,
      allowSymbols: false
    }
  };

  function randonstr(length, options = {allowUppercase : true, allowNumber : true, allowSymbols : true}){
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+[]{}|;:,.<>?';
    let chars = lowercase;
    if(options.allowNumber) chars += numbers;
    if(options.allowUppercase) chars += uppercase;
    if(options.allowSymbols) chars += symbols;
    let result = "";
    for (let i = 0 ; i<length ; i++){
        const index = Math.floor(Math.random() * chars.length);
        result += chars[index];
    }
    return result;
  }

function randomName() {
    const length = Math.floor(Math.random() * (state.constraints.maxLength - state.constraints.minLength + 1)) + state.constraints.minLength;
    return randonstr(length, state.constraints);
}

function randomLastName() {
    const length = Math.floor(Math.random() * (state.constraints.maxLength - state.constraints.minLength + 1)) + state.constraints.minLength;
    return randonstr(length, state.constraints);
}

function randomAge(){
    return Math.floor( Math.random() * (80-18 +1)) + 18;
}

function randomEmail(name , lastname){
    const domains = ['example.com' , 'test.com' , 'mail.com'];
    const domain = domains[Math.floor(Math.random() * domains.length)];
    const number = Math.floor(Math.random() * 1000);
    return `${name}.${lastname}${number}@${domain}`
}

function generate(){
    const name = randomName();
    const lastname = randomLastName();
    const email = randomEmail(name , lastname)
    const age = randomAge();
    return {name,lastname, email, age}
}
const test = generate();
console.log(test);

function generateRecords(){
    const count = Math.floor(Math.random() * (10000 - 500 +1) ) + 500;
    const records = [];
    for(let i = 0; i < count ; i++){
        records.push(generate());
    }
    state.records = records;
    const now = new Date();
    state.history.push({
        time : now.toLocaleString(),
        count : count
    })
    return count;
}

// document.getElementById("generateBtn").addEventListener("click" , ()=>{
//     const count = generateRecords();
//     console.log(`تعداد ریکورد ها : ${count}`);
//     console.log(state.history);
//     console.log(state.records);
// })

//table
 function rendertable(records){
    const panel = document.getElementById("contents-panel");
    let html = "<table border = '1' style = 'width: 100%; border-collapse : collapse;' ><tr> <th> name</th> <th> lastName </th> <th> age </th> <th> email</th> </tr>";
    for(const record of records){
        html += `<tr>
        <td> ${record.name} </td>
        <td> ${record.lastname} </td>
        <td> ${record.age} </td>
        <td> ${record.email} </td>
        </tr>
        `
    }
    html += "</table>";
    panel.innerHTML = html;
 }
 //detail
 function renderDetails(records) {
    const panel = document.getElementById("contents-panel");
    let html = "";
    for (const record of records) {
        html += `<div style="border:1px solid #ccc; padding:5px; margin-bottom:5px;">
                    <p>Name: ${record.name}</p>
                    <p>Last Name: ${record.lastname}</p>
                    <p>Age: ${record.age}</p>
                    <p>Email: ${record.email}</p>
                 </div>`;
    }
    panel.innerHTML = html;
}
function render(){
    const start = (state.currentPage - 1) * state.perPage;
    const end = start + state.perPage;
    const pageRecord = state.records.slice(start , end);
    if(state.displayMode === 'table'){
        rendertable(pageRecord);
    }else{
        renderDetails(pageRecord)
    }
    updatePagBtn();
}

document.getElementById("generateBtn").addEventListener("click" , ()=>{
    updateConstraints();
    generateRecords();
    state.currentPage = 1;
    render();
    renderHistory();
    updateTitle();
})

document.getElementById("display-mode").addEventListener("change" , (a)=>{
    state.displayMode = a.target.value;
    render();
})

document.getElementById("prev").addEventListener("click" , ()=>{
    if(state.currentPage > 1){
        state.currentPage--;
        render();
        document.getElementById("page-number" ).textContent = state.currentPage;
    }
})

document.getElementById("next").addEventListener("click" , ()=>{
    const totalpage = Math.ceil(state.records.length / state.perPage)
    if(state.currentPage < totalpage){
        state.currentPage++;
        render();
        document.getElementById("page-number").textContent = state.currentPage;
    }
})
function renderHistory(){
    const panel = document.getElementById("history-panel");
    let html = "";
    for(const item of state.history){
        html += `<div>
        ${item.time} - ${item.count}`
    }
    panel.innerHTML = html;
}

function getTime(){
    const now = new Date();
    return now.toLocaleString();
}
function renderTime(){
    const panel = document.getElementById("time-panel");
    panel.textContent = getTime();
}

setInterval(()=>{
    renderTime();
}, 1000);


function updateConstraints(){
    state.constraints.minLength = 
    Number(document.getElementById("min-length").value);

    state.constraints.maxLength = 
    Number(document.getElementById("max-length").value);

    state.constraints.allowNumbers = 
    Number(document.getElementById("allow-numbers").value);
    state.constraints.allowSymbols = 
    Number(document.getElementById("allow-symbols").value);
    state.constraints.allowUppercase = 
    Number(document.getElementById("allow-uppercase").value);
}

document.getElementById("per-page").addEventListener("change" , (e) => {
    state.perPage = Number(e.target.value);
    state.currentPage = 1;
    render();
})

function updatePagBtn() {
    const totalPages = Math.ceil(state.records.length / state.perPage);
    const prevBtn = document.getElementById("prev");
    prevBtn.disabled = state.currentPage === 1;
    const nextBtn = document.getElementById("next");
    nextBtn.disabled = state.currentPage === totalPages || totalPages === 0;
    document.getElementById("page-number").textContent = `${state.currentPage} / ${totalPages}`;
}

function updateTitle(){
    const lastHistory = state.history[state.history.length -1];
    const panel = document.getElementById("title");
    let html = `Description: Generated ${lastHistory.count} records at ${lastHistory.time}:`;
    panel.innerHTML = html;
}