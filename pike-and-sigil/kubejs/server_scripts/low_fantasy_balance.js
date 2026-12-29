// ============================================================================
// Pike and Sigil — Low-Fantasy & Pike-and-Shot Balance Script
// Target: Minecraft 1.21.1 (NeoForge) | KubeJS 7
// ============================================================================

// 1. BLACK-POWDER LOGISTICS & PIKE-AND-SHOT ECONOMY
// Armies using muskets and cannons shouldn't rely on unnatural vanilla Creeper
// mob farms. This adds grounded medieval-alchemical saltpeter/black-powder
// recipes using charcoal + bone meal (nitre) + redstone/blaze catalysts.
ServerEvents.recipes(event => {
    event.shapeless(
        Item.of('minecraft:gunpowder', 3),
        [
            'minecraft:charcoal',
            'minecraft:charcoal',
            'minecraft:bone_meal',
            'minecraft:bone_meal',
            'minecraft:redstone'
        ]
    ).id('pike_and_sigil:black_powder_redstone')

    event.shapeless(
        Item.of('minecraft:gunpowder', 6),
        [
            'minecraft:charcoal',
            'minecraft:charcoal',
            'minecraft:charcoal',
            'minecraft:bone_meal',
            'minecraft:bone_meal',
            'minecraft:blaze_powder'
        ]
    ).id('pike_and_sigil:black_powder_refined')
})

// Supply carts and warehouses should stay essential, so backpacks can't nest
// upgrades or stack past tier 2. Matching by output also covers the storage
// conversion recipes from Sophisticated Storage.
ServerEvents.recipes(event => {
    event.remove({ output: 'sophisticatedbackpacks:inception_upgrade' })
    event.remove({ output: /^sophisticatedbackpacks:stack_upgrade_(.*_to_)?(tier_[34]|omega_tier)(_conversion)?$/ })
})

// 2. KEEP SIEGES DESTRUCTIVE, STOP RANDOM CREEPER GRIEFING
// Fortress walls should crumble to trebuchets and cannons—not a stray nighttime
// creeper blowing up your Town Hall warehouse.
LevelEvents.beforeExplosion(event => {
    const exploder = event.exploder
    if (exploder && exploder.type === 'minecraft:creeper') {
        event.setExplosionMode('none')
    }
})

// 3. CO-OP ONBOARDING & LOW-FANTASY BASELINE ATTRIBUTES
// Gently tones down baseline spell power & mana regen so spells act as rare,
// tactical battlefield support alongside pike-and-shot formations.
PlayerEvents.loggedIn(event => {
    const player = event.player
    if (!player.stages.has('pike_and_sigil_welcomed')) {
        player.stages.add('pike_and_sigil_welcomed')

        player.tell(Text.gold('=== Welcome to Pike and Sigil ==='))
        player.tell(Text.gray('1. Join your squad in ')
            .append(Text.yellow('FTB Teams'))
            .append(Text.gray(' so quests & claims are shared.')))
        player.tell(Text.gray('2. Align to the same ')
            .append(Text.yellow('Hundred Years Warfare'))
            .append(Text.gray(' faction to prevent friendly fire.')))
        player.tell(Text.gray('3. Open your ')
            .append(Text.aqua('HYW Tutorial Manual'))
            .append(Text.gray(' & '))
            .append(Text.aqua('FTB Quests'))
            .append(Text.gray(' for Chapter I.')))

        if (Platform.isLoaded('irons_spellbooks')) {
            event.server.runCommandSilent(
                `attribute ${player.username} irons_spellbooks:spell_power base set 0.8`
            )
            event.server.runCommandSilent(
                `attribute ${player.username} irons_spellbooks:mana_regen base set 0.75`
            )
        }
    }
})
