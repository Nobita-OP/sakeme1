const color = require('../../configuration/colors.json')
const footer = require('../../configuration/footer.json')
module.exports = {
        name: 'skip',
        aliases : ['s'],
        description : 'To skip to the next song :3',
        category: 'Music',
        run: async (client, message, args) => {
        const { channel } = message.member.voice;
        if (!channel) return message.channel.send({embed : {
          description : `:x: \`You have to be in a voice channel to use this command\` `
        }});
        if (message.guild.me.voice.channel !== message.member.voice.channel) {
            return message.channel.send({embed : {
              description : `:x: \`You have to be in the same channel as the bot\``,
              color : color.error
            }})
          }
        const serverQueue = client.queue.get(message.guild.id);
        if (!serverQueue) return message.channel.send({embed : {
          description : `:x: \`Nothing is playing\``,
          color : color.error
        }})
      try {
        serverQueue.connection.dispatcher.end();
        return message.channel.send({
          embed:{
          color: color.blue,
          description: `⏩ Skipped the music for you`
          
        }})
      } catch {
          serverQueue.connection.dispatcher.end();
          await channel.leave();
          return message.channel.send({embed:{
        description : `💥 \`Something Went Wrong In The Bot, Wtf are you doing\``,
        color : color.boom
      }})
      }
    }
};
