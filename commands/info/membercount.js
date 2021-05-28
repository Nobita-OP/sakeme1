const {Discord, MessageEmbed} = require("discord.js")
module.exports = {
    name: `membercount`,
    aliases: ["mc", "members"],
    category: "info",
    description: "counts the members in the server",
    usage: `_membercount`,
    run: async (client, message, args) => {
      const embed = new MessageEmbed()
      .setColor(0x66ffff)
      .setTimestamp(new Date())
      .addField("Members", message.guild.memberCount)
      message.channel.send(embed)
}}