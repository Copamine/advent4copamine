import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`rahhhh hello <@${event.user}>!!!! i hope you are having a good day! welcome to the channel!!!`)
        }
    });

    app.message('dude', async ({ message, say }) => {
  // Handle only newly posted messages here
     if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
    ) {
    await say(`guy`);
     }
    });

    app.message('guy', async ({ message, say }) => {
  // Handle only newly posted messages here
     if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
    ) {
    await say(`dude`);
     }
    });

    app.message('who is me', async ({ message, say }) => {
  // Handle only newly posted messages here
     if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
    ) {
    await say(`you is <@${message.user}>`);
     }
    });

    app.message('who is you', async ({ message, say }) => {
  // Handle only newly posted messages here
     if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
    ) {
    await say(`me is dude guy`);
     }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running! yayyyyy!');
})();