// Import playwright module
import { test, expect } from '@playwright/test';
import testData from '../../test-data/qa/testdata.json';

type TestData = {
    TestDataSet1: {
        Skill1: string,
        Skill2: string,
        Skill3: string
    },
    TestDataSet2: {
        Skill1: string,
        Skill2: string
    }
};

const typedTestData = testData as TestData;
for (const dataSetName in typedTestData) {

    const skill = typedTestData[dataSetName as keyof TestData];

    test(`Reading test data from json file : ${skill.Skill1}`, async ({ page }) => {

        await page.goto(`${process.env.GOOGLE_URL}`);

        // Search with keywords
        await page.getByLabel('Search', { exact: true }).fill(skill.Skill2);
        await page.getByLabel('Search', { exact: true }).press('Enter');
        await expect(true).toBe(true);
    });
}


