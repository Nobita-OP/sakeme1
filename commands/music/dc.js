const { MessageEmbed } = require('discord.js')
module.exports = {
    name: 'disconnect',
    cooldown: 7,
    description: "Leave Voice Channel!",
    usage: "Leave",
    examples: ["leave", 'description'],
    category: 'Music',
    run: async (client, message, args) => {
    const Channel = message.member.voice.channel,
        Bot = message.guild.me.voice.channel;
    if (!Channel) return message.channel.send("Error: No Voice Channel!");
    if (!Bot) return message.channel.send("Error: No Bot Voice Channel!");
    if (Bot.id != Channel.id) return message.channel.send("Error: Different Voice Channels!");

    try {
        const embed = new MessageEmbed()
        .setAuthor('disconnected the voice channel', message.author.displayAvatarURL({dynamic: true}))
        .setColor(0x66ffff)
        await Bot.leave();
        await message.channel.send(embed)
    } catch (e) {
        return message.channel.send("Error: Unknown").then(() => console.log(e));
    };
}
};