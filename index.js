const { Client, Collection, MessageEmbed } = require("discord.js");
const { config, Token, prefix } = require("./config.json");
const fs = require("fs");
const client = new Client({
    disableEveryone: true
});
client.commands = new Collection();
client.aliases = new Collection();
client.categories = fs.readdirSync("./commands/");
client.queue = new Map();

const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('Hello Express app!')
});

app.listen(3000, () => {
  console.log('server started');
});


client.shop = {
  laptop: {
    cost: 2000
  },
  mobile: {
    cost: 1000
  },
  pc: {
    cost: 3000
  }
};

["command", "event"].forEach(handler => {
  require(`./handlers/${handler}`)(client);
})

client.on("ready", () => {
    console.log(`Hi, ${client.user.username} is now online!`);
    client.user.setPresence({ activity: { name: "<help", type: "WATCHING"}, status: 'idle'})
});



client.on("message", async message => {
    const prefix = `<`;

    if (message.author.bot) return;
    if (!message.guild) return;
    if (!message.content.startsWith(prefix)) return;
    if (!message.member) message.member = await message.guild.fetchMember(message);

    const args = message.content.slice(prefix.length).trim().split(/ +/g);
    const cmd = args.shift().toLowerCase();
    
    if (cmd.length === 0) return;
    
    let command = client.commands.get(cmd);
    if (!command) command = client.commands.get(client.aliases.get(cmd));
    if (command) 
      command.run(client, message, args);
})


client.login(Token)