import {test,expect} from '@playwright/test';
import{LoginPage} from '../pages/login';
import{DataProvider} from '../utils/dataprovider';
import {RandomUtil} from '../utils/randomUtil';
import {testconfig} from '../testconfig';





let loginPage: LoginPage;

const csvpath='testdata/login.csv';
const loginData = DataProvider.getDatafromCsv(csvpath);

const jsonpath='testdata/login.json';
const loginDataJson = DataProvider.getDatafromJson(jsonpath);


test.beforeEach(async({page})=>{

    await page.goto(testconfig.baseUrl);
    loginPage = new LoginPage(page);

});
for (const data of loginData) {
test(`@ master login test ${data.username}`,async({page})=>{

    await loginPage.login(data.username, data.password);
    //await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index',{timeout:15000});
    
});

}

for (const data of loginDataJson) {
test(`@ master login test ${data.username} using Json`,async({page})=>{

    await loginPage.login(data.username, data.password);
    //await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index',{timeout:15000});
    console.log(data.expectedResult);
    
});

}