//Print Hello world
console.log("Hello world");

//Reverse string
let original_str="Hello";
let rev_str= original_str.split("").reverse().join(" ");
console.log(rev_str);

//create a function and put Hello world in the function

const url =  "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
const username_locator= " ";
const password_locator ="";
const click_login_btn_locator ="";
const landing_page_locator ="";

function gotto(page ){
    page.goto(url)

}

function username(enter_username){
    page.enter_username = username_locator;

}
function password (enter_password) {
    page.enter_password=password_locator;

}
function click_login(){
    page.click_login=click_login_btn_locator ;
}
function validate_Landingpage(){
    page.landing_page_locator;
}

//Test file 

gotto
username
password
click_login
validate_Landingpage

