import { test as baseTest, expect } from '@playwright/test';
import { readFileSync } from 'fs';
import { join } from 'path';

const dataPath = join(__dirname, '..', 'Data', 'loginData.json');
const loginData = JSON.parse(readFileSync(dataPath, 'utf8'));

type Fixtures = {
  loginData: typeof loginData;
};

export const test = baseTest.extend<Fixtures>({
  loginData: async ({}: any, use: (arg0: any) => any) => {
    await use(loginData);
  },
});

export { expect };
