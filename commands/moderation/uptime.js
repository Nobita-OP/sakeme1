const discord = require("discord.js");

module.exports = {
  name: "uptime",
  aliases: ["u"],
  description: "uptime.description",
  category: 'info',

  run(client, message, args) {
    let seconds = Math.floor(message.client.uptime / 1000);
    let minutes = Math.floor(seconds / 60);
    let hours = Math.floor(minutes / 60);
    let days = Math.floor(hours / 24);
    seconds %= 60;
    minutes %= 60;
    hours %= 24;

    let embed = new discord.MessageEmbed()

      .setAuthor(
        client.user.username, client.user.displayAvatarURL()
      )
      .addField(
        "UPTIME",
        days +
          "Day's, " +
          hours +
          "Hour's, " +
          minutes +
          "Minute's, " +
          seconds +
          "Second's"
      )
      .setThumbnail(client.user.displayAvatarURL())
      .setColor(0x66ffff)
      .setFooter(
        "Requested By : " + message.author.tag,
        message.author.displayAvatarURL()
      )
      .setTimestamp((message.timestamp = Date.now()));

    message.channel.send(embed).catch(console.error);
  }
};
