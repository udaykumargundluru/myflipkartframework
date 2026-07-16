
import {test,expect} from '../src/fixtures/pagefixtures';



test.beforeEach(async({loginPage})=>
{
    await loginPage.goToLoginPage();
}
)

test('login page title test',async({loginPage})=>
{
    const pagetitle=await loginPage.getLoginPageTitle();
    console.log('login page title is:' ,pagetitle);
    expect(pagetitle).toBe('Account Login');

})


test('forgot password link test',async({loginPage})=>
{
    expect(await loginPage.isforgotpwdexist()).toBeTruthy();  
})

test('login success test',async({loginPage,homePage})=>
{
    await loginPage.doLogin(process.env.APPUSERNAME!,process.env.APPPASSWORD!);
    expect.soft(await homePage.islogoutlink()).toBeTruthy();
    expect.soft(await homePage.getHomePageTitle()).toBe('My Account');

    
    
})

