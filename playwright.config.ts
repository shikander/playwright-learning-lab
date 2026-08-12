import { defineConfig, devices } from "playwright/test";

export default defineConfig({

    testDir: './src/tests',

    use:{
        channel: 'msedge',
        headless: false
    },
    
    projects:[
        {
            name: 'Microsoft Edge',
            use:
                {
                    ...devices['Desktop Edge'],
                    channel: 'msedge'
                }
        }
    ]
})