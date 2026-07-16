
import {test,expect} from '@playwright/test';
import {LoginPage} from '../src/pages/LoginPage';
import {HomePage} from '../src/pages/HomePage';

let loginPage:LoginPage ;
let homePage:HomePage ;

test.beforeEach(async({page})=>
{
    loginPage=new LoginPage(page);
    await loginPage.goToLoginPage();
    homePage=new HomePage(page);
}
)

test('login page title test',async()=>
{
    const pagetitle=await loginPage.getLoginPageTitle();
    console.log('login page title is:' ,pagetitle);
    expect(pagetitle).toBe('Account Login');

})


test('forgot password link test',async()=>
{
    expect(await loginPage.isforgotpwdexist()).toBeTruthy();  
})

test('login success test',async()=>
{
    await loginPage.doLogin('pwtestbatch@open.com', 'pw123');
    expect(await homePage.islogoutlink()).toBeTruthy();
    expect(await homePage.getHomePageTitle()).toBe('My Account');
    
})