//console.log("Hello world, this is a test");

const questGiver = ['Grumpy blacksmith', 'Old Hag', 'Hasty Farmer', 'Nobleman', 'Night Templar', 'Wondering Preist', 'Shady shopkeeper'];
const questContent = ['Mine 5 iron Ore', 'Collect 10 herbs', 'Slay 3 wolves terriorizing the town', 'Investiage the sewers', 'Take out the heratic', 'Slay 3 imps', 'Find 3 ???'];
const questReward = ['Iron Sword', 'Potion of healing', '5 Cinnimon rolls', 'Steel Chestplate', 'Amulate of purity', 'Book of Horrors'];

//To get a randomly generated Quest
const quest = () => {
    let a = questGiver[Math.floor(Math.random() * questGiver.length)];
    let b = questContent[Math.floor(Math.random() * questContent.length)];
    let c = questReward[Math.floor(Math.random() * questReward.length)];

    return `${a} has issued the quest: ${b}. Reward: ${c}. Do you accept: Yes/No?`;
}

console.log(quest());