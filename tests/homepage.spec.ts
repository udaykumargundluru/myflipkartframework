
import {test,expect} from '@playwright/test';
import {LoginPage} from '../src/pages/LoginPage';
import {HomePage} from '../src/pages/HomePage';

let loginPage:LoginPage ;
let homePage:HomePage ;


test.beforeEach(async({page})=>
{
    loginPage=new LoginPage(page);
    await loginPage.goToLoginPage();
    await loginPage.doLogin('udayqe1@gmail.com','Cgi@1234567');
    homePage=new HomePage(page);
})


test('home page title test',async()=>
{
    const pagetitle=await homePage.getHomePageTitle();
    console.log('home page title is:' ,pagetitle);
    expect(pagetitle).toBe('My Account');

})

test('logout link test exist ',async()=>
{
    expect(await homePage.islogoutlink()).toBeTruthy();  
})

test('homepageheadrs exist ',async()=>
{
    let allheaders=await homePage.getHomePageHeaders();
    console.log('home page headers are' +allheaders);
    expect.soft(allheaders).toHaveLength(4);
    expect.soft(allheaders).toEqual(
        [
            'My Account',
            'My Orders',
            'My Affiliate Account',
            'Newsletter'
        ]
    )
})

