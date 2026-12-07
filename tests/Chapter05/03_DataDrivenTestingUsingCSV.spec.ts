import { test, expect } from '@playwright/test'

import{parse} from 'csv-parse/sync'
import fs from 'fs'
import path from 'path'

type testRecord ={
    skill1:string,
    skill2:string
}

const records = parse(
 fs.readFileSync(path.join(__dirname,'../../test-data/qa/testdata.csv')),
 {
    columns:true,
    skipEmptyLines:true
 }
) as testRecord[]

for (const record of records) {
    test(`Data driven using csv file ${record.skill1}`, async ({ page }) => {
        await page.goto(`${process.env.GOOGLE_URL}`);
        await page.getByLabel('Search', { exact: true }).first().fill(record.skill1);
        await expect(true).toBe(true);

    });

}

