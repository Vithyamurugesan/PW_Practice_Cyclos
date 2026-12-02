// import {Before,After,BeforeAll,AfterAll,Status} from "@cucumber/cucumber";
// import {chromium,Browser} from "@playwright/test";
// import {CustomWorld} from "../world/CustomWorld";
// import "../utils/Env";

// import {logger} from "../utils/Logger";
// import {LoginPage} from "../pages/LoginPage";
// //import {RegisterPage} from "../pages/RegisterPage";

// let browser:Browser;
// BeforeAll(async()=>{
//        logger.info("Launching Browser")
//        browser=await chromium.launch({headless:false});
// });

// Before(async function(this:CustomWorld,scenario){
//     logger.info(`Starting scenario:${scenario.pickle.name}`);

//     browser=browser;
//     this.context=await browser.newContext();
//     this.page=await this.context.newPage();
//     this.loginPage=new LoginPage(this.page);
//     //this.registerPage=new RegisterPage(this.page);

// });

// After(async function (this: CustomWorld, scenario) {

//     console.log(scenario.result?.status);

//     if (scenario.result?.status === Status.FAILED) {
//         const path = `reports/screenshots/${Date.now()}.png`;
//         await this.page.screenshot({ path });

//         logger.error(`Scenario FAILED: ${scenario.pickle.name}`);
//         logger.error(`Screenshot saved: ${path}`);
//     } else {
//         logger.info(`Scenario PASSED: ${scenario.pickle.name}`);
//     }

//     await this.page.close();
//     await this.context.close();
// });

// AfterAll(async()=>{
//     logger.info("Closing Browsers"); 
//     await browser.close();
// });