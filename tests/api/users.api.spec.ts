
import {test,expect} from 'playwright/test';

let AUTH_TOKEN= {Authorization:'Bearer 1c83bcde5050fd1833e4e3e4e96dfca33bca7959fa0b80fcb35b3fdb41ca086c'};

test.skip('get user test', async ({request})=>
{

    let response=await request.get('https://gorest.co.in/public/v2/users/',
        {
            headers:AUTH_TOKEN
        });

        //console.log(response);
        let jsonBody=await response.json();
        console.log(jsonBody);

        console.log(response.status());
        console.log(response.statusText());
}
)

test.only('create user test', async ({request})=>
{

    let userdata={
        name:'udayK',
        email:'uday1234@gmail3.com',
        gender:'male',
        status:'active'
    }

    let response=await request.post('https://gorest.co.in/public/v2/users',
        {
            headers:AUTH_TOKEN,
            data:userdata

        });

        //console.log(response);
        let jsonBody=await response.json();
        console.log(jsonBody);

        console.log(response.status());
        console.log(response.statusText());
}
)
