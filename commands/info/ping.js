const { MessageEmbed } = require('discord.js')

module.exports = {
  name: "ping",
  description: "Check if the bot was online.",
  category: 'info',
  usage: "<ping",
  aliases: [],
  example: "!ping",
  run: async (client, message, args) => {
  let embed = new MessageEmbed()
  .setTitle('Pong!!')
  .setDescription(`Ping is ${client.ws.ping}`)
  .setColor(0x66ffff)
  message.channel.send(embed);
}
};
