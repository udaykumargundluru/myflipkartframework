import {BasePage} from "./BasePage";
import {Locator,type Page} from '@playwright/test'

export class HomePage extends BasePage{

    //Locators: Private in nature

    private readonly logoutLink:Locator;
    private readonly headers:Locator;


    //const of class and initialize the variables
    constructor(page:Page){
        super(page);
        this.logoutLink=page.getByRole('link', { name: 'Logout' });
        this.headers=page.getByRole('heading', {level: 2});
    }
    
    //public page action methods/behavior

    async getHomePageTitle():Promise<string>
    {
        return await this.page.title();
    }

    async islogoutlink():Promise<boolean>
    {
        return await this.logoutLink.isVisible();
    }

    async getHomePageHeaders():Promise<string[]>
    {
        return await this.headers.allInnerTexts();
    }



}