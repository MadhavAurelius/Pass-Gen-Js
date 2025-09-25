let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$";

let Password = document.getElementById('Password')
let Sixteen = document.getElementById('Generate2')
let ThirtyTwo = document.getElementById('Generate3')





function eight(){
let result = ''

for(let i = 0;i<8 ;i++)
{
    let a = Math.floor(Math.random()*chars.length)
result += chars[a]


}
Password.textContent = result

}

function sixteen(){
let result = ''
for(let i = 0;i<16;i++)
{
    let a = Math.floor(Math.random()*chars.length)
result += chars[a]
}
Password.textContent = result

}

function thirtytwo(){
let result = ''

for(let i = 0;i<32;i++)
{
    let a = Math.floor(Math.random()*chars.length)
result += chars[a]
}
Password.textContent = result

}
