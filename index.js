const {
  Client,
  GatewayIntentBits,
  SlashCommandBuilder,
  REST,
  Routes
} = require("discord.js");

const TOKEN = "MTQ2MDUyMzcxNDMzMTI3OTQyNQ.G9_lGR.zupwxv-Jy_gNtxT0wXK79tlDnKpazPVJXtApqA";
const CLIENT_ID = "1460523714331279425";

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once("ready", async () => {
  console.log(`✅ Bot ligado como ${client.user.tag}`);

  const commands = [
    new SlashCommandBuilder()
      .setName("cookiedecodification")
      .setDescription("Repete exatamente o texto que você escrever")
      .addStringOption(option =>
        option
          .setName("texto")
          .setDescription("Escreva qualquer coisa")
          .setRequired(true)
      )
      .toJSON()
  ];

  const rest = new REST({ version: "10" }).setToken(TOKEN);

  await rest.put(
    Routes.applicationCommands(CLIENT_ID),
    { body: commands }
  );

  console.log("✅ Comando registrado");
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "cookiedecodification") {
    const texto = interaction.options.getString("texto");
    await interaction.reply(texto);
  }
});

client.login(TOKEN);
