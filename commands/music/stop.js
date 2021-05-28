const color = require('../../configuration/colors.json')
const footer = require('../../configuration/footer.json')
const {MessageEmbed} = require('discord.js')
module.exports = {
        name: 'stop',
        aliases : ['leave'],
        category: 'Music',
        description :  'To Make the bot leave the channel and clear the queue :3',
        
    run: async (client, message, args) => {
        const { channel } = message.member.voice;
        if (!channel){ message.channel.send({embed :{
          description : `:x: \`You have to be in a voice channel to use this command\``,
          color  : color.error
        }})
        }
        if (message.guild.me.voice.channel !== message.member.voice.channel) {
            return message.channel.send({embed : {
              description : `:x: \`You have to be in the same channel as the bot\` `,
              color : color.error
            }})
          }
        const serverQueue = client.queue.get(message.guild.id);
      try {
        if (serverQueue) {
        serverQueue.songs = [];
        serverQueue.connection.dispatcher.end()
        message.guild.me.voice.channel.leave();
        } else {
        channel.leave();
        }
        return message.channel.send({embed: {
          description: `left the voice channel`,
          color : color.error
          
          }})
      } catch {
          serverQueue.connection.dispatcher.end();
          await channel.leave();
          return message.channel.send({embed:{
        description : `💥 \`Something went wrong in the bot system , try again later\``,
        color : color.boom
      }})
      }
    }
};
