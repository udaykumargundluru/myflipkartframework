
import {test,expect} from '../src/fixtures/pagefixtures';



test.beforeEach(async({loginPage})=>
{

    await loginPage.goToLoginPage();
    await loginPage.doLogin('udayqe1@gmail.com','Cgi@1234567');
    
})


test('home page title test',async({homePage})=>
{
    const pagetitle=await homePage.getHomePageTitle();
    console.log('home page title is:' ,pagetitle);
    expect(pagetitle).toBe('My Account');

})

test('logout link test exist ',async({homePage})=>
{
    expect(await homePage.islogoutlink()).toBeTruthy();  
})

test('homepageheadrs exist ',async({homePage})=>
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

