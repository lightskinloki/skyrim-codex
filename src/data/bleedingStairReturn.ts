/* Generated session content only: build_continuation_review.ts. TONIGHT 30 NOVEMBER. */
import type { CampaignModule } from "@/types/campaign";
export const BLEEDING_STAIR_RETURN: CampaignModule = {
  "id": "bleeding-return:tonight-2026-11-30",
  "name": "The Bleeding Stair — TONIGHT · 30 November",
  "scenes": [
    {
      "id": "continuation-review:decisions",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "START — tonight at a glance",
      "subtitle": "Resume the fight. Companion scenes use actual openings; no replay of GEAR’s decision.",
      "type": "social",
      "kind": "conversation",
      "schemaVersion": 2,
      "blocks": [
        {
          "id": "continuation-review:b55",
          "kind": "readAloud",
          "paragraphs": [
            "The Lanterns were still fighting Jasper. Gaelen was still at the working. The anchors remained under attack."
          ]
        },
        {
          "id": "continuation-review:b56",
          "kind": "card",
          "title": "Run order",
          "items": [
            "1. Restore actual initiative, positions, resources and needle counts. The shared pool is 239 remaining. Do not reset combat or deploy new enemies.",
            "2. Resume actual turns. Bring Varon’s request into Gaelen’s first available opening; give Saijah and Alfonso a real chance to provide help now.",
            "3. Nora asks with Orion/Alfonso present. Gaelen tries freely; the contact reveals damaged, finite remnants. Nora accepts help; the party can offer the Augur and practical support afterward.",
            "4. Each treatment/contact Major replaces that turn’s ritual work. Continue real combat between short conversational beats.",
            "5. Shared zero shuts down the array and its weather immediately. Resolve living opponents and a real escape attempt, then Varon/Nora/GEAR outcomes. No victory delayed to force a speech."
          ]
        },
        {
          "id": "continuation-review:b57",
          "kind": "gmAlert",
          "text": "NORA: her parents cannot be recovered. Every attempt to communicate consumes their remaining integrity. No fluent goodbye, rescue promise, parent extraction or automatic new spell. Varon’s cure remains permanent and free. Neither acceptance requires support for the ritual."
        },
        {
          "id": "continuation-review:b58",
          "kind": "card",
          "title": "Shared array — tonight’s conversion",
          "items": [
            "239 remaining; five physical locations, one pool. Existing DR10. Orion counter-note: Major, Hard Magic (-4), 100 bypass damage. Net damage reduces the one pool. An area effect damages the linked system once, not once per anchor caught; separate attacks still each count. At zero: whole array neutralized, working disrupted, combat weather ends. Wider Eldergleam corruption remains. No separate three/five-down thresholds. These shared-zero/AoE procedures are tonight’s authored conversion, not recovered play."
          ]
        },
        {
          "id": "continuation-review:b59",
          "kind": "card",
          "title": "Settled companions",
          "items": [
            "GEAR already chose the Lanterns on Davinia’s existing-data argument; do not reopen it. Ylva, Bjorn and Mila are settled. Varon and Nora accepting help is separate from loyalty. Preserve current characters, not older recap states."
          ]
        },
        {
          "id": "continuation-review:b60",
          "kind": "exit",
          "description": "Resume current fight",
          "targetSceneId": "bleeding-return:combat"
        },
        {
          "id": "continuation-review:b61",
          "kind": "exit",
          "description": "Varon — full cure scene",
          "targetSceneId": "varon-free-form:cure"
        },
        {
          "id": "continuation-review:b62",
          "kind": "exit",
          "description": "Nora — full contact scene",
          "targetSceneId": "continuation-review:nora"
        },
        {
          "id": "continuation-review:b63",
          "kind": "exit",
          "description": "Needles — full player rules",
          "targetSceneId": "continuation-review:needles"
        },
        {
          "id": "continuation-review:b64",
          "kind": "exit",
          "description": "Resolve the actual ending",
          "targetSceneId": "bleeding-return:endings"
        },
        {
          "id": "continuation-review:b65",
          "kind": "exit",
          "description": "Optional historical recap",
          "targetSceneId": "bleeding-return:recap-1"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "continuation-review"
      ]
    },
    {
      "id": "bleeding-return:pickup",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "10 — Restore the fight, not the defaults",
      "subtitle": "Continue after Chapter 32; reconcile actual saves while play is paused.",
      "kind": "scene",
      "type": "set-piece",
      "blocks": [
        {
          "id": "continuation-review:b128",
          "kind": "gmAlert",
          "text": "CURRENT: shared pool 239. Restore actual saves, then play. Approved needle rules are in B; complete Nora contact is in N1. No review decision blocks play."
        },
        {
          "id": "continuation-review:b31",
          "kind": "readAloud",
          "paragraphs": [
            "The Lanterns were still fighting Jasper. Gaelen was still at the working. The anchors remained under attack."
          ]
        },
        {
          "id": "continuation-review:b32",
          "kind": "card",
          "title": "Restore actual state",
          "items": [
            "The fight continues. Jasper and Gaelen have not been defeated in the record. The anchors have ONE shared pool with 239 remaining. Its original maximum is unknown. Davinia is at the surface; do not credit her actions to Ismara. Orion took skooma; dose, exact time and remaining effects are not reconstructed. GEAR agreed to help after Davinia's argument about his existing records and the value of retaining the Lanterns as allies. His choice is settled; completed research is a separate question.",
            "Use actual saves for initiative, positions, HP/FP, active effects, lodged needles, potions and spent abilities. The older second-turn pickup is superseded. Chapter 32 includes later turns, a killed Dawn member, Orion's two-round confinement, resisted paralysis and a Firestorm that hit GEAR. Do not restore four living keepers or assume all effects remain active. Reconcile uncertainties openly before resuming; record any reconstruction as a new table agreement rather than recovered fact."
          ]
        },
        {
          "id": "continuation-review:b33",
          "kind": "gmNote",
          "text": "The read-aloud above is the closing paragraph of Chapter 32, quoted verbatim. Give players time to recover their own saves; agree any unknowns visibly. The old full recap is optional historical material, not the latest session."
        },
        {
          "id": "continuation-review:b34",
          "kind": "exit",
          "description": "Opening decisions",
          "targetSceneId": "continuation-review:decisions"
        },
        {
          "id": "continuation-review:b35",
          "kind": "exit",
          "description": "Live combat and companion openings",
          "targetSceneId": "bleeding-return:combat"
        },
        {
          "id": "continuation-review:b36",
          "kind": "exit",
          "description": "Respond to an argument",
          "targetSceneId": "bleeding-return:director"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "return-session"
      ],
      "schemaVersion": 2
    },
    {
      "id": "continuation-review:needles",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "B — Bound Needle Swarm",
      "subtitle": "Approved ladder and eight-point resistance damage; disclose before use.",
      "type": "social",
      "kind": "conversation",
      "schemaVersion": 2,
      "blocks": [
        {
          "id": "continuation-review:b66",
          "kind": "readAloud",
          "paragraphs": [
            "Before the next needle attack, here are the control rules and how you can remove the needles."
          ]
        },
        {
          "id": "continuation-review:b67",
          "kind": "card",
          "title": "Full mechanics and player information",
          "items": [
            "TABLE-ESTABLISHED BASE Four needles were launched in one volley. Each had its own Magic attack roll. Three hits produced 24 fire damage as ONE combined hit, applying the victim's DR once. Successful needles lodge. Three needles permitted a basic ten-foot downward yank. Four were identified as the threshold for greater control. Do not restore the old one-needle attack cap.",
            "GM'S SUBSEQUENT DESIGN RULING Basic control at three or fewer uses Jasper's Magic roll alone. Fine control is contested: victim's Might against Jasper's Magic. Successful resistance prevents the commanded movement but causes irreducible tearing damage. These are future rules, not actions already played in Chapter 32.",
            "TONIGHT -- APPROVED LADDER / EXECUTION CARD Summon: existing Bonus, 5 FP; the swarm is already summoned. Volley: Major, up to FOUR needles total, allocated before rolling, 30-foot range and line of sight. Roll Magic separately per needle. Each successful needle adds 8 fire before that victim's mitigation. Group hits by victim; apply DR once to each victim's combined volley. New needles lodge even if armor absorbs the fire, matching the volley/control distinction.",
            "One lodged needle: basic pull up to 10 feet toward Jasper. Two: horizontal pull up to 10 feet in a chosen direction. Three: pull up to 10 feet in any direction, including down. Each basic command is ONE Minor, ONE victim, Jasper's Magic roll only; failed roll produces no movement or new damage. These direction distinctions and the Minor cost are tonight’s implementation; only the played three-needle downward yank is recovered table fact.",
            "Four: precise limb command, such as opening a hand or releasing an item. Five: direct the whole body's movement up to 10 feet. Six or more: compel one ordinary weapon attack against a target in that victim's actual reach. Each fine command is ONE Major against ONE victim. Jasper rolls Magic; victim rolls Might. A basic pull remains a basic command even with six needles: extra needles never automatically add a contest to it.",
            "Opposed resolution: Jasper fails -- no control and no tearing. Jasper succeeds and victim fails -- command happens. Both succeed -- lower d20 wins under the GM guide. Tie: victim holds. If the victim successfully resists a successful fine command, take 8 irreducible damage once for that command, irrespective of needle count. No tearing on a failed Jasper roll. Eight irreducible resistance damage is approved by the GM.",
            "An induced attack uses the victim's normal attack roll and ordinary weapon damage. No forced spells, FP expenditure, power attacks, automatic critical, extra attacks, or spending the victim's future action budget. Physical obstructions and actual reach still matter. No movement through solid walls. Falling uses the existing falling rule, not free added fire.",
            "Removal: one Minor removes one lodged needle. Recall: existing Free; recalled needles leave the body and stop counting, without free damage. Record counts per victim. No assumed starting count from an uncertain transcript attribution. No new upkeep or extra damage per lodged needle. Jasper's bought Tempo supplies action slots, not multiplied Bonus/Free actions or a multiplied volley cap inside a single Major. The existing absorption-triggered Bonus needle attack launches ONE needle, with its own Magic roll, range and 8 fire; it is not another four-needle Major volley. This is the absorption-trigger execution, distinct from the Major volley.",
            "PLAYER INFORMATION -- SAY BEFORE THE NEXT VOLLEY/COMMAND Before the next use, disclose the entire ladder, action costs, resistance, tearing damage, removal, range and recall. Players must know what an additional needle changes and how to remove one. Give each victim their actual count. Keep Jasper's unrelated private resources out of the handout."
          ]
        },
        {
          "id": "continuation-review:b68",
          "kind": "gmNote",
          "text": "Four launched per Major, eight fire each hit; combine hits per victim, then DR once. Basic pull: Minor and Jasper Magic alone. Fine control: Major and Might versus Magic; successful resistance to a successful command causes eight irreducible damage. One Minor removes one needle."
        },
        {
          "id": "continuation-review:b69",
          "kind": "exit",
          "description": "Return to combat",
          "targetSceneId": "bleeding-return:combat"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "continuation-review"
      ]
    },
    {
      "id": "continuation-review:nora",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "N1 — Nora: the contact",
      "subtitle": "LOAD-BEARING. Read blue blocks and spoken lines; stop for players at every marked pause.",
      "type": "social",
      "kind": "conversation",
      "schemaVersion": 2,
      "blocks": [
        {
          "id": "continuation-review:b70",
          "kind": "readAloud",
          "paragraphs": [
            "Nora closes her fingers around the two stones at her throat."
          ]
        },
        {
          "id": "continuation-review:b71",
          "kind": "gmAlert",
          "text": "Read the contact in short beats with the players. Parents remain unrecoverable. Nora accepts help, not allegiance. The Augur is a subsequent research path, not a veto on accepting Gaelen’s kindness."
        },
        {
          "id": "continuation-review:b72",
          "kind": "card",
          "title": "GM truth — settled",
          "items": [
            "Nora accepts Gaelen's freely offered help. Acceptance buys no allegiance, support for the ritual, forgiveness or departure from the Lanterns. Her parents cannot be recovered under any circumstances. Soul trapping removed them from the regenerative cycle; their expenditure is permanent. Their protection consumes their remaining integrity. Communication spends that same finite remainder. No complete speech, coherent goodbye, restored personality, secret intact backup, extraction or alternative vessel. What persists most strongly is their care for their daughter.",
            "The Augur differs: his soul never left Mundus. His distributed existence preserves continuity. The crystal contacts him; it does not contain him. He is a meaningful research partner, never proof the parents are savable. Gaelen has never solved this problem. He learns what is happening here. Nora is already a Master of Conjuration. This permits an attempt at original spell creation; it does not provide comprehension or automatic success."
          ]
        },
        {
          "id": "continuation-review:b73",
          "kind": "card",
          "title": "Contact — executable procedure",
          "items": [
            "Stage the request at Gaelen's next real opportunity, where Orion or Alfonso can participate. Use actual movement, initiative and available FP. Give the players a response at every STOP. These beats may span turns. Never award Gaelen ritual progress on a Major spent helping someone.",
            "Tonight's contact implementation: willing Nora holds her own gems; Gaelen touches a gem, spends one Major and 8 FP, and maintains the working with subsequent Majors. His real resources still apply. No additional FP upkeep, no roll gates the first recognition. Range is touch while opening and maintaining. The perceptible image occupies the space above her hands; nearby observers can see it and hear its broken sounds. It carries attempted gestures and sensory fragments, not coherent speech or physical transport. Release or loss of consciousness closes it immediately. A Major used for something else ends it. The parents' communication consumes integrity, not HP from Nora and not a newly invented one-question/one-revival tally. Show the deterioration after the first voluntary response; stop to offer closure. Never run a mandatory extra round of damage for dramatic effect. No new or replenished revival is granted. Preserve the actual remaining protection count; if unknown, record it as unknown rather than inventing it.",
            "If a player physically prevents contact, resolve the action honestly. Nora's decision remains to accept; prevention is not her persuaded refusal. If Gaelen dies or escapes first, do not rewind. Nora asks for his method while he is available; if he has already handed it over, she retains it. Prioritize the opening, but never suspend an earned victory for a cutscene."
          ]
        },
        {
          "id": "continuation-review:b74",
          "kind": "card",
          "title": "ASK",
          "items": [
            "Play the following beat, then give the players the floor."
          ]
        },
        {
          "id": "continuation-review:b75",
          "kind": "readAloud",
          "paragraphs": [
            "Nora closes her fingers around the two stones at her throat. She turns toward Orion and holds them out between them."
          ]
        },
        {
          "id": "continuation-review:b76",
          "kind": "spoken",
          "speaker": "NORA",
          "line": "I need to ask him. Will you stay with me?"
        },
        {
          "id": "continuation-review:b77",
          "kind": "gmNote",
          "text": "STOP: Address Orion's player. If he is elsewhere, let Nora call to him and use actual movement; offer Alfonso the same participation if he is present. Read the next beat only once Gaelen can hear her."
        },
        {
          "id": "continuation-review:b78",
          "kind": "spoken",
          "speaker": "NORA",
          "line": "My parents are in these. Can you help me reach them?"
        },
        {
          "id": "continuation-review:b79",
          "kind": "readAloud",
          "paragraphs": [
            "Gaelen looks down at the stones. He brings his hand close, then pauses."
          ]
        },
        {
          "id": "continuation-review:b80",
          "kind": "spoken",
          "speaker": "GAELEN",
          "line": "I haven't tried this. I can try to open a connection, if you'll let me."
        },
        {
          "id": "continuation-review:b81",
          "kind": "gmNote",
          "text": "STOP: Let the players question, inspect, assist or act. He answers uncertainty honestly. He cannot guarantee conversation, restoration or release. If asked for a price: \"Nothing.\" If asked about loyalty: \"You can still oppose me.\" Nora accepts: \"Please. Try.\""
        },
        {
          "id": "continuation-review:b82",
          "kind": "card",
          "title": "FIRST CONTACT",
          "items": [
            "Play the following beat, then give the players the floor."
          ]
        },
        {
          "id": "continuation-review:b83",
          "kind": "readAloud",
          "paragraphs": [
            "Gaelen places two fingers against one stone. A patch of light gathers above Nora's hands. The edge of a palm forms inside it, with two fingers curled inward. It reaches toward her. The wrist breaks into flecks. The fingers appear again beside her thumb."
          ]
        },
        {
          "id": "continuation-review:b84",
          "kind": "spoken",
          "speaker": "NORA",
          "line": "Mum? Dad? It's me."
        },
        {
          "id": "continuation-review:b85",
          "kind": "readAloud",
          "paragraphs": [
            "She opens her hand beneath the light. A second outline gathers around it. Its fingers close across hers. A breath catches, repeats, and catches again. Nora presses her other hand over the outline."
          ]
        },
        {
          "id": "continuation-review:b86",
          "kind": "spoken",
          "speaker": "NORA",
          "line": "Can you hear me?"
        },
        {
          "id": "continuation-review:b87",
          "kind": "gmNote",
          "text": "STOP: Let nearby players speak, examine or touch Nora's shoulder if they choose. No player action or conclusion is scripted. The paired fragments belong to her parents; assign neither fragment to a named parent. Their shared attempt at comfort establishes the bond without inventing family history. One addressed response is enough to proceed; do not require a persuasion roll, riddle, translated sentence or correctly guessed question."
        },
        {
          "id": "continuation-review:b88",
          "kind": "card",
          "title": "THE COST",
          "items": [
            "Play the following beat, then give the players the floor."
          ]
        },
        {
          "id": "continuation-review:b89",
          "kind": "readAloud",
          "paragraphs": [
            "The outline closes again. This time the fingers meet beside Nora's wrist. The same breath repeats, shorter. The palm separates into bright pieces. Several pieces fade while the remaining fingers keep trying to close."
          ]
        },
        {
          "id": "continuation-review:b90",
          "kind": "spoken",
          "speaker": "GAELEN",
          "line": "Wait. Each time they answer, there's less. Nora, I need to close it."
        },
        {
          "id": "continuation-review:b91",
          "kind": "spoken",
          "speaker": "NORA",
          "line": "Just let me tell them."
        },
        {
          "id": "continuation-review:b92",
          "kind": "gmNote",
          "text": "STOP: Give Orion and Alfonso the floor. If they examine the gems or channel, give the load-bearing finding without a roll: the response and her protection draw on the same finite remainder; neither replenishes it. Gaelen can observe the worsening response. He cannot read private memories or suddenly claim exhaustive Soul Cairn expertise. A player proposing a test hears its cost before any expenditure. Ordinary healing restores living tissue; it cannot regenerate consumed souls. Closing the channel preserves what remains of the protection; it does not switch it off."
        },
        {
          "id": "continuation-review:b93",
          "kind": "gmNote",
          "text": "IF NORA ASKS FOR ONE MORE ANSWER"
        },
        {
          "id": "continuation-review:b94",
          "kind": "spoken",
          "speaker": "GAELEN",
          "line": "You can speak. Let them stop trying to answer you. Please."
        },
        {
          "id": "continuation-review:b95",
          "kind": "spoken",
          "speaker": "NORA",
          "line": "I love you."
        },
        {
          "id": "continuation-review:b96",
          "kind": "readAloud",
          "paragraphs": [
            "Nora holds her hand beneath the scattered light. Gaelen lifts his fingers from the stone. The last outline thins across her palm and disappears. She keeps her hand open."
          ]
        },
        {
          "id": "continuation-review:b97",
          "kind": "gmNote",
          "text": "STOP: Hold here for the players. No reply from the parents, no automatic hug, no order that anyone feel guilt, gratitude or forgiveness. If a player helps close sooner, preserve that action and omit later attempted replies."
        },
        {
          "id": "continuation-review:b98",
          "kind": "card",
          "title": "THE WORKING",
          "items": [
            "Play the following beat, then give the players the floor."
          ]
        },
        {
          "id": "continuation-review:b99",
          "kind": "readAloud",
          "paragraphs": [
            "Gaelen takes a sheet from his notes and starts marking it. He draws a second figure beside the first, joins them, then draws a line around both. He holds the sheet toward Nora."
          ]
        },
        {
          "id": "continuation-review:b100",
          "kind": "spoken",
          "speaker": "GAELEN",
          "line": "This is how I opened it. You'll need to understand each part before you try it yourself. I can show you where I started."
        },
        {
          "id": "continuation-review:b101",
          "kind": "spoken",
          "speaker": "NORA",
          "line": "I want it. I'll learn it."
        },
        {
          "id": "continuation-review:b102",
          "kind": "gmNote",
          "text": "STOP: Give the working below to Nora and the players who ask to study with her. If Gaelen lacks an opportunity to write during combat, he explains the sequence aloud for Nora to record or writes during an actual truce. Do not count writing as ritual progress. If pressed about rescue, he says: \"I don't know how to give them back to you.\" He offers no false guarantee. His encouragement concerns learning and understanding what remains."
        },
        {
          "id": "continuation-review:b103",
          "kind": "card",
          "title": "MASTER CONJURATION — the working Nora receives",
          "items": [
            "MASTER CONJURATION -- CONTACT THROUGH AN EXISTING SOUL BOND Purpose: render an already connected soul's attempted communication perceptible to nearby observers while retaining the subject in its current vessel/condition. This neither calls a dead person back nor restores one. This working is exceptionally complex: identification, selective contact, translation, bounded manifestation and safe closure must work together.",
            "1. IDENTIFY the actual gem, its resident remainder and the existing bond    to Nora. Record which signal belongs to protection before opening. 2. CONNECT through that existing bond. Preserve its attachment to Nora;    open no free-standing gate and invite no unrelated entity. 3. TRANSLATE attempted sensation/gesture into visible and audible form.    Preserve gaps and errors. Filling them with expected words fabricates    an answer; apparent fluency would not establish identity or recovery. 4. BOUND the manifestation to communication. Retain the soul's existing    location and exclude physical passage or displacement of another soul. 5. CLOSE the added channel while leaving the protective bond intact.    Response weakens: stop. Loss of caster control: added channel closes.",
            "Tonight's demonstrated execution is Gaelen's touch/Major/8 FP, maintained with subsequent Majors, described in PROCEDURE. It is a research working, not an automatic addition to Nora's castable spells. Master Conjuration is the prerequisite to attempt creation; Nora meets it now. She still must understand and construct the operation. Somatic modifications are distinct from original spell creation. No invented AP price, study-day quota, crafting TN, or automatic learn-on-a-roll is charged tonight. Actual original-spell creation rules are not yet designed. If she wants to begin now, let her document and explain these five operations and identify the translation/closure problem to investigate. That produces usable research, not an uncosted repeat cast or a false rescue unlock. Repeat contact would still consume her parents even after she masters it."
          ]
        },
        {
          "id": "continuation-review:b104",
          "kind": "gmNote",
          "text": "Use if the players mention him, ask about disembodied survival, or inspect: the working. The clue is freely available; no roll or correct question gates the next lead. Give this short reminder as GM context if needed: \"You have contacted the Augur through a crystal. His mind remained in the College's stone when the crystal was removed.\""
        },
        {
          "id": "continuation-review:b105",
          "kind": "gmNote",
          "text": "NORA -- TO THE PLAYER HOLDING OR DISCUSSING THE CRYSTAL: Could we ask him about this?"
        },
        {
          "id": "continuation-review:b106",
          "kind": "gmNote",
          "text": "STOP: Let the players make the connection and choose how to contact him. She accepts their concrete offer of help; it never retroactively cancels her acceptance of Gaelen's help. If they call during combat, use the crystal's actual remaining availability; no restoration of a spent use. Where its current use is unknown, agree it openly before an expenditure."
        },
        {
          "id": "continuation-review:b107",
          "kind": "gmNote",
          "text": "IF CONTACT IS AVAILABLE"
        },
        {
          "id": "continuation-review:b108",
          "kind": "spoken",
          "speaker": "AUGUR",
          "line": "Let me see the working. Tell me what happened when she spoke to them."
        },
        {
          "id": "continuation-review:b109",
          "kind": "gmNote",
          "text": "GM: The Augur can help examine the identification/translation/closure problem. He achieved continuity with his soul remaining in Mundus. He cannot restore spent souls, supply the parents' missing speech, or complete a new spell without the creators' work. Do not give him invented FP, daily research progress or automatic spell-making rules. Taking the working and the party's observed sequence is a concrete next step. If his crystal is unavailable, preserve those records for the next contact, not a new fetch quest or a requirement to return to Winterhold before any progress."
        },
        {
          "id": "continuation-review:b110",
          "kind": "gmNote",
          "text": "IF ASKED WHY HE CAN EXIST AND THEY CANNOT"
        },
        {
          "id": "continuation-review:b111",
          "kind": "spoken",
          "speaker": "AUGUR",
          "line": "My soul remained here. What they have spent is gone."
        },
        {
          "id": "continuation-review:b112",
          "kind": "gmNote",
          "text": "IF THE PARTY ORDERS NORA TO REFUSE GAELEN"
        },
        {
          "id": "continuation-review:b113",
          "kind": "spoken",
          "speaker": "NORA",
          "line": "He's helping me. You can stay with me, but I'm going to accept it."
        },
        {
          "id": "continuation-review:b114",
          "kind": "gmNote",
          "text": "IF THE PARTY OFFERS THE AUGUR AS A REPLACEMENT BEFORE CONTACT"
        },
        {
          "id": "continuation-review:b115",
          "kind": "spoken",
          "speaker": "NORA",
          "line": "Then we'll ask him too. I still want to try this."
        },
        {
          "id": "continuation-review:b116",
          "kind": "gmNote",
          "text": "IF THE PARTY OFFERS COMPANY AND RESEARCH"
        },
        {
          "id": "continuation-review:b117",
          "kind": "spoken",
          "speaker": "NORA",
          "line": "Yes. Please keep the notes. I want to remember what happened."
        },
        {
          "id": "continuation-review:b118",
          "kind": "card",
          "title": "Record what actually happened",
          "items": [
            "Record actual contact/provider, who participated, whether it was stopped, the perceptible fragments, actual working received, Augur contact/remaining availability, and the concrete next work the players offered. Nora can value Gaelen's help while staying with the Lanterns and opposing his ritual. Never force a defection, demand gratitude, or make her renounce him as the price of friendship. Grief continues with the living; tonight is its catalyst. No parent release, final goodbye, spell mastery gain, HP/FP refill or rest."
          ]
        },
        {
          "id": "continuation-review:b119",
          "kind": "gmNote",
          "text": "GM's current instructions: irreversible parental consumption; love and\nprotection persist; communication consumes integrity; Gaelen surprised,\nuncertain and freely helpful; Nora accepts; Master gates original creation;\nAugur's soul stayed in Mundus; Augur offers another research relationship.\nChapter 15:153-159: Augur distributed in stone; crystal communicates.\nContact staging, sheet and 8 FP execution are authored preparation, not\nrecovered play. Hand imagery develops the GM-approved sensory proposal.\nNew dialogue audited before drafting against WRITING GUIDE IX.0-8:\n0 physical action; 1 sustained sincerity; 2 no lecture; 3 no meta-awareness;\n4 no broken performance; 5 no reversal stinger; 6 no invented history;\n7 request/consent/warning/support; 8 no rhetorical self-justification."
        },
        {
          "id": "continuation-review:b120",
          "kind": "exit",
          "description": "Return to actual combat",
          "targetSceneId": "bleeding-return:combat"
        },
        {
          "id": "continuation-review:b121",
          "kind": "exit",
          "description": "Aftermath",
          "targetSceneId": "bleeding-return:aftermath"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "continuation-review"
      ]
    },
    {
      "id": "continuation-review:research",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "N2 — Nora’s working and next research",
      "subtitle": "Master rank permits creation attempts. Original spell-creation mechanics are not yet a system.",
      "type": "social",
      "kind": "conversation",
      "schemaVersion": 2,
      "blocks": [
        {
          "id": "continuation-review:b122",
          "kind": "readAloud",
          "paragraphs": [
            "Gaelen holds out the sheet covered with joined figures and annotations."
          ]
        },
        {
          "id": "continuation-review:b123",
          "kind": "card",
          "title": "Working received — only if actually delivered",
          "items": [
            "MASTER CONJURATION -- CONTACT THROUGH AN EXISTING SOUL BOND Purpose: render an already connected soul's attempted communication perceptible to nearby observers while retaining the subject in its current vessel/condition. This neither calls a dead person back nor restores one. This working is exceptionally complex: identification, selective contact, translation, bounded manifestation and safe closure must work together.",
            "1. IDENTIFY the actual gem, its resident remainder and the existing bond    to Nora. Record which signal belongs to protection before opening. 2. CONNECT through that existing bond. Preserve its attachment to Nora;    open no free-standing gate and invite no unrelated entity. 3. TRANSLATE attempted sensation/gesture into visible and audible form.    Preserve gaps and errors. Filling them with expected words fabricates    an answer; apparent fluency would not establish identity or recovery. 4. BOUND the manifestation to communication. Retain the soul's existing    location and exclude physical passage or displacement of another soul. 5. CLOSE the added channel while leaving the protective bond intact.    Response weakens: stop. Loss of caster control: added channel closes.",
            "Tonight's demonstrated execution is Gaelen's touch/Major/8 FP, maintained with subsequent Majors, described in PROCEDURE. It is a research working, not an automatic addition to Nora's castable spells. Master Conjuration is the prerequisite to attempt creation; Nora meets it now. She still must understand and construct the operation. Somatic modifications are distinct from original spell creation. No invented AP price, study-day quota, crafting TN, or automatic learn-on-a-roll is charged tonight. Actual original-spell creation rules are not yet designed. If she wants to begin now, let her document and explain these five operations and identify the translation/closure problem to investigate. That produces usable research, not an uncosted repeat cast or a false rescue unlock. Repeat contact would still consume her parents even after she masters it."
          ]
        },
        {
          "id": "continuation-review:b124",
          "kind": "card",
          "title": "Augur and integrity",
          "items": [
            "Nora accepts Gaelen's freely offered help. Acceptance buys no allegiance, support for the ritual, forgiveness or departure from the Lanterns. Her parents cannot be recovered under any circumstances. Soul trapping removed them from the regenerative cycle; their expenditure is permanent. Their protection consumes their remaining integrity. Communication spends that same finite remainder. No complete speech, coherent goodbye, restored personality, secret intact backup, extraction or alternative vessel. What persists most strongly is their care for their daughter.",
            "The Augur differs: his soul never left Mundus. His distributed existence preserves continuity. The crystal contacts him; it does not contain him. He is a meaningful research partner, never proof the parents are savable. Gaelen has never solved this problem. He learns what is happening here. Nora is already a Master of Conjuration. This permits an attempt at original spell creation; it does not provide comprehension or automatic success."
          ]
        },
        {
          "id": "continuation-review:b125",
          "kind": "gmNote",
          "text": "Do not hand this sheet to the players twice. This page repeats the working for convenient reference after the contact. No invented rescue, new spell cost or mastery award."
        },
        {
          "id": "continuation-review:b126",
          "kind": "exit",
          "description": "Nora’s complete scene",
          "targetSceneId": "continuation-review:nora"
        },
        {
          "id": "continuation-review:b127",
          "kind": "exit",
          "description": "Aftermath",
          "targetSceneId": "bleeding-return:aftermath"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "continuation-review"
      ]
    },
    {
      "id": "varon-free-form:cure",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "V1 — Varon: help without allegiance",
      "subtitle": "Offer early in the live encounter. Real cure; no recruitment payment.",
      "type": "social",
      "kind": "conversation",
      "schemaVersion": 2,
      "blocks": [
        {
          "id": "varon-free-form:b1",
          "kind": "gmAlert",
          "text": "FUTURE PREP, NOT PLAYED. This replaces the old Varon defection branch. Start here to review Varon; do not replay the old entrance/GEAR decision. Other next-session prep remains unfinished."
        },
        {
          "id": "varon-free-form:b2",
          "kind": "card",
          "title": "Locked purpose and player agency",
          "items": [
            "Gaelen is the good man in this encounter. He sincerely wants to save the world and openly accepts that his work will end the world as it is. His kindness to Varon is real, immediate, and unconditional. He treats a man opposing him because that man asks for help.",
            "The cure purchases nothing. It creates no service, oath, allegiance, debt, loyalty binding, emotional excision, or obligation to spare Gaelen. It persists if Varon continues helping the Lanterns oppose the ritual, if Gaelen leaves, or if Gaelen dies. Do not later reveal a hidden price.",
            "DEFAULT: Gaelen cures Varon unless Saijah/Alfonso actually provide an effective remedy here. Another promise, reassurance, warning, loyalty appeal, or persuasion roll alone does not make him wait again. Give the players an actionable opportunity, then let Varon receive the help. Respect a real alternative. Temporary analgesia must be identified as temporary; it is not secretly equivalent to the permanent cure.",
            "Do not enforce a mandatory cutscene against physical player actions. Restraint/attack is a physical intervention with its actual consequences, not proof Varon consented to wait. Use real initiative and positions. Place this opportunity early on Gaelen's next available turn instead of leaving it behind an optional lore question or a roster of speeches. Do not add HP, resurrect Gaelen, or delay an earned victory to finish it.",
            "VARON'S SPECIFIC SUITABILITY His upbringing, training, and repeated surgeries left no permanent internal bodily map. His current resting self-image is Breton. Gaelen repairs the existing damage and gives him voluntary control over form. The first comfortable body is Breton; he is not locked to it. He learns to guide further changes over time. The cure is immediate; mastery grows. The body is physically coherent, not an illusion stretched over surgical damage. His identity, memories, feelings, and attachments remain his.",
            "The GM's target is that the players leave questioning their own conduct. Never narrate that they feel guilty, recognize hypocrisy, or change sides. Make the freely given help observable and let the table judge it."
          ]
        },
        {
          "id": "varon-free-form:b3",
          "kind": "gmNote",
          "text": "GM: Run where Saijah or Alfonso can see/hear Varon. Use actual positions. Gaelen sees the scar-touch; he does not know the private vault conversation. Ask for the players' actions at each stop. The following dialogue is new proposed performance text implementing the locked design."
        },
        {
          "id": "varon-free-form:b4",
          "kind": "readAloud",
          "paragraphs": [
            "Varon's right hand twitches. He presses his thumb behind his ear. Gaelen looks from his hand to his face."
          ]
        },
        {
          "id": "varon-free-form:b5",
          "kind": "spoken",
          "speaker": "GAELEN",
          "line": "Does it hurt?"
        },
        {
          "id": "varon-free-form:b6",
          "kind": "spoken",
          "speaker": "VARON",
          "line": "All of it."
        },
        {
          "id": "varon-free-form:b7",
          "kind": "spoken",
          "speaker": "GAELEN",
          "line": "May I look?"
        },
        {
          "id": "varon-free-form:b8",
          "kind": "stop",
          "text": "Let a nearby player act or speak. If Varon discloses his prior request, that is how Gaelen learns it. Do not announce it for him."
        },
        {
          "id": "varon-free-form:b9",
          "kind": "gmNote",
          "text": "VARON -- TO ALFONSO, IF NO EFFECTIVE REMEDY HAS YET BEEN PROVIDED"
        },
        {
          "id": "varon-free-form:b10",
          "kind": "spoken",
          "speaker": "VARON",
          "line": "Can you help me now?"
        },
        {
          "id": "varon-free-form:b11",
          "kind": "stop",
          "text": "Give Alfonso and Saijah the floor. They need an executable answer, not an instant full diagnosis. Resolve an actual treatment fairly. If it works, that success stands: Gaelen accepts it and does not undo it."
        },
        {
          "id": "varon-free-form:b12",
          "kind": "gmNote",
          "text": "IF THEY ASK VARON TO KEEP WAITING"
        },
        {
          "id": "varon-free-form:b13",
          "kind": "spoken",
          "speaker": "VARON",
          "line": "How long?"
        },
        {
          "id": "varon-free-form:b14",
          "kind": "gmNote",
          "text": "GM: Hear the answer. Another unspecified future promise does not retain his consent to waiting. Do not use a hidden loyalty TN. If a concrete temporary remedy is proposed, tell him its duration and limits openly."
        },
        {
          "id": "varon-free-form:b15",
          "kind": "gmNote",
          "text": "GAELEN -- EXPLAINS THE ACTUAL OFFER BEFORE CONSENT"
        },
        {
          "id": "varon-free-form:b16",
          "kind": "spoken",
          "speaker": "GAELEN",
          "line": "I can change your body so it can move without tearing at itself. You can learn to change it yourself. Your face, your eyes, the bones underneath."
        },
        {
          "id": "varon-free-form:b17",
          "kind": "spoken",
          "speaker": "VARON",
          "line": "What do you want for it?"
        },
        {
          "id": "varon-free-form:b18",
          "kind": "spoken",
          "speaker": "GAELEN",
          "line": "Nothing."
        },
        {
          "id": "varon-free-form:b19",
          "kind": "gmNote",
          "text": "Give the full terms aloud before consent. This is plain GM clarification, not secret lore."
        },
        {
          "id": "varon-free-form:b20",
          "kind": "readAloud",
          "paragraphs": [
            "The treatment is free and permanent. Varon keeps his mind and memories. His current Breton appearance becomes comfortable living anatomy. Further changes will take practice. Accepting creates no allegiance or debt and does not require him to support the ritual or stop helping the Lanterns. The old surgical pain ends; unrelated wounds still need ordinary care."
          ]
        },
        {
          "id": "varon-free-form:b21",
          "kind": "gmNote",
          "text": "VARON -- IF THE PARTY HAS PROVIDED NO EFFECTIVE REMEDY"
        },
        {
          "id": "varon-free-form:b22",
          "kind": "spoken",
          "speaker": "VARON",
          "line": "Yes. Please."
        },
        {
          "id": "varon-free-form:b23",
          "kind": "gmNote",
          "text": "GM: That is consent to the stated treatment, not to the world-changing ritual. Use Gaelen's actual Major, 8 FP, and touch range. If a player physically interferes, resolve that actual action; do not turn it into a persuasion victory or narrate through it. Gaelen does not retaliate."
        },
        {
          "id": "varon-free-form:b24",
          "kind": "gmNote",
          "text": "READ ALOUD -- ONLY ON COMPLETED TREATMENT"
        },
        {
          "id": "varon-free-form:b25",
          "kind": "readAloud",
          "paragraphs": [
            "Gaelen rests his hand against Varon's wrist. The skin draws smooth along the old seams. Varon opens his fingers, closes them, and turns his wrist. He runs his thumb behind his ear and along his jaw. Then he does it again."
          ]
        },
        {
          "id": "varon-free-form:b26",
          "kind": "spoken",
          "speaker": "VARON",
          "line": "It's stopped."
        },
        {
          "id": "varon-free-form:b27",
          "kind": "stop",
          "text": "Let the players respond. Gaelen asks for no acknowledgment. When he resumes the work, the cure remains. Do not award loyalty to its giver."
        },
        {
          "id": "varon-free-form:b28",
          "kind": "gmNote",
          "text": "GM -- MAKE THE BENEFIT LEGIBLE Tell the table that Varon now has three total Minor Actions per turn. On his next turn, let his actual controller use that freedom to move and act. No free attacks or an automatic hit to demonstrate his gratitude. Record CURED, provider, chosen resting form, Free Form Stage 0, three total Minors, unchanged HP/FP unless an actual separate effect altered them."
        },
        {
          "id": "varon-free-form:b29",
          "kind": "gmNote",
          "text": "FIRST PRACTICE -- OPTIONAL, AFTER FIGHTING, NOT AN EXTRA COMBAT TURN Let Varon try changing one small feature. Use the study roll above. On success, describe one ear tip lengthening while his fingers follow it. He guides it back. This is one study success, not instant Stage 1 mastery. If no time is available now, keep the opportunity for the first rest."
        },
        {
          "id": "varon-free-form:b30",
          "kind": "card",
          "title": "Cure implementation — NEW DEFAULTS, not previously approved numbers",
          "items": [
            "- Gaelen's treatment: one Major Action, touch, willing Varon, 8 FP.   A signature application to Varon's particular condition, not a learned   mass-healing spell. No roll determines whether the promised cure is real.   Move into reach using actual movement; never teleport the patient.   Gaelen cannot simultaneously spend that Major on maintaining the work. - A PC alternative uses the actual ability, cost, action and checks it   requires. Hearing it does not consume the PC's action. Explain an   impossible proposal's physical limitation before charging resources. - The cure is not a general HP/FP refill, short rest, or removal of   unrelated combat conditions. Ordinary injury can still hurt him. - His Major allowance is unchanged. Three total Minors replace the normal   one: two extra, not three extra, and not three extra Major attacks.   Costs and per-turn limits on techniques still apply. Additional turns   each have this same baseline; Tempo adds/removes its stated action slots. - No racial-package swap or racial-stat recalculation. The transformed   condition is race-neutral for mechanics; keep recorded attributes.   It grants no racial power, and does not retain/use a former racial   power. Training and learned skills remain. Do not award Dragonskin."
          ]
        },
        {
          "id": "varon-free-form:b31",
          "kind": "card",
          "title": "Free Form — complete current learning card; NEW implementation defaults",
          "items": [
            "Scope: self only, physical living humanoid form. Flesh, nerves, bone and eyes change together. No altered soul, borrowed memories, languages, skills, spell ranks, racial powers, equipment, armor, or phylactery. No animal/dragon/Daedric forms, regeneration, extra limbs, damage bonus, natural weapon, immunity, automatic escape, or automatic deception. This body still suffers ordinary injury. Changing form cannot heal it. He can sustain a chosen form without concentration or an upkeep cost. Sleep/unconsciousness does not strip away the form or undo the cure. Breton is his resting self-image, not a compulsory reset or lifespan bill. Do not age him, shorten his remaining life, or assign racial vulnerabilities from appearance. These require separate design if ever relevant.",
            "Stage 0 -- CURED / UNTRAINED Existing scars and nerve damage cease causing pain. Three total Minors are active immediately. A first small experiment is available, not a complete disguise. Stage 1 is learned through three successful practice sessions, each a Standard Magic roll against his OWN current Magic. One qualifying study session per in-fiction day; multiple combat turns cannot be farmed into days of training. Failed study spends that session without removing accumulated successes or bringing pain back. Natural 20 produces a temporary harmless cosmetic mismatch; it causes no injury.",
            "Stage 1 -- LOCAL CONTROL Minor Action, 1 FP, no roll to repeat a learned alteration: change one feature such as eye color, hair, ear shape, nose or surface skin tone. No stat/racial change. A true new feature can be practised under the same learning rule. Three further successful daily study sessions unlock Stage 2. They may overlap ordinary travel/rest, not an active fight.",
            "Stage 2 -- COMPLETE PRESENTATION Major Action, 3 FP, change the overall humanoid appearance within his existing height/build envelope. No size/reach/movement/strength change. Voice copying, exact impersonation, unfamiliar anatomy and broad changes of stature are NOT yet mastered. A learned appearance requires no roll; convincing someone he is another person uses ordinary opposed deception and evidence. Knowing a face supplies no private knowledge about it.",
            "Future mastery: full humanoid stature/voice and precise impersonation are the long-term direction, not unlocked powers tonight. Build those limits when Stage 2 is earned. Mark the stage honestly; no vague at-will disguise is awarded at Stage 0. His movement reward never depends on study success."
          ]
        },
        {
          "id": "varon-free-form:b32",
          "kind": "combat",
          "combat": {
            "title": "Varon — record actual outcome, not the plan",
            "objective": "Keep cure, progression and retention separate. These fields do not alter his character sheet automatically.",
            "statusFields": [
              {
                "id": "varon-free-form:cure-state",
                "label": "Treatment / provider",
                "initial": "Not yet played"
              },
              {
                "id": "varon-free-form:form",
                "label": "Chosen resting form",
                "initial": "Breton proposed; consent not yet played"
              },
              {
                "id": "varon-free-form:stage",
                "label": "Control stage / daily study successes",
                "initial": "Not yet cured; no successes awarded"
              },
              {
                "id": "varon-free-form:minors",
                "label": "Minor actions / sheet update",
                "initial": "Normal until cure; then 3 TOTAL"
              },
              {
                "id": "varon-free-form:response",
                "label": "Party’s actual help / response",
                "initial": "Not yet played"
              },
              {
                "id": "varon-free-form:retention",
                "label": "Stay / Valenwood / other chosen result",
                "initial": "Unresolved; never automatic Dawn recruitment"
              }
            ],
            "trackers": [],
            "cards": [],
            "triggers": [],
            "enemies": [],
            "tierNote": "No encounter deployment, automatic healing, NPC mutation, loyalty roll, or resource reset."
          }
        },
        {
          "id": "varon-free-form:b33",
          "kind": "exit",
          "description": "Return to live combat",
          "targetSceneId": "bleeding-return:combat"
        },
        {
          "id": "varon-free-form:b34",
          "kind": "exit",
          "description": "Afterward: staying or leaving",
          "targetSceneId": "varon-free-form:aftermath"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "next-session-prep",
        "Varon"
      ]
    },
    {
      "id": "varon-free-form:aftermath",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "V2 — Varon: what freedom means afterward",
      "subtitle": "Retained convictions or Valenwood. The cure is never a loyalty transaction.",
      "type": "social",
      "kind": "conversation",
      "schemaVersion": 2,
      "blocks": [
        {
          "id": "varon-free-form:b35",
          "kind": "gmAlert",
          "text": "Use the actual cure/party response. A cured Varon does not join the Dawn. He may stay, or choose his own road. Never decide Saijah’s reply."
        },
        {
          "id": "varon-free-form:b36",
          "kind": "gmNote",
          "text": "Decide from actual treatment, respect for his choice, material support, and how the party behaves. No affection score or single persuasion roll. Accepting Gaelen's treatment is not itself grounds to remove him."
        },
        {
          "id": "varon-free-form:b37",
          "kind": "gmNote",
          "text": "IF HE STAYS Keep his new convictions. He regards Gaelen's kindness and freedom of form as real evidence, not a lapse the party talked him out of. Let him raise that belief when a disguise is requested, a bodily transformation is condemned, or another companion needs help. Give him a concrete stake and address a PC. Do not repeat a philosophical monologue every rest. He does not become the GM's mouthpiece or explain PC expertise to them."
        },
        {
          "id": "varon-free-form:b38",
          "kind": "gmNote",
          "text": "IF THE PARTY FAILS TO RETAIN HIM Run after immediate danger, with time for replies. He chooses Valenwood, his heritage, and a life outside the Shadowscales/Dark Brotherhood. He does not join Gaelen, aid another ritual, or take revenge on the Lanterns. This is a possible future outcome, not his departure already recorded."
        },
        {
          "id": "varon-free-form:b39",
          "kind": "spoken",
          "speaker": "VARON",
          "line": "I'm going to Valenwood. I want to see where I come from."
        },
        {
          "id": "varon-free-form:b40",
          "kind": "stop",
          "text": "Let the player he addresses answer. Friendship and departure can coexist. His freedom includes choosing this journey."
        },
        {
          "id": "varon-free-form:b41",
          "kind": "gmNote",
          "text": "VARON -- TO ORION, PRIVATELY IF THEIR ACTUAL POSITIONS ALLOW"
        },
        {
          "id": "varon-free-form:b42",
          "kind": "spoken",
          "speaker": "VARON",
          "line": "Finish Hroki's contract. The Brotherhood is discussing a contract on you. Grelod drew attention, and you've kept them waiting. You can still put this right. Be careful."
        },
        {
          "id": "varon-free-form:b43",
          "kind": "gmNote",
          "text": "GM: This warning is a new GM-established development for this planned departure, not a message recovered from the transcript. Do not invent an earlier letter, named informant, dispatched assassin, or clock deadline. He warns Orion while there is still a route back into their good graces."
        },
        {
          "id": "varon-free-form:b44",
          "kind": "spoken",
          "speaker": "VARON",
          "line": "Good luck."
        },
        {
          "id": "varon-free-form:b45",
          "kind": "readAloud",
          "paragraphs": [
            "Varon stops beside Saijah. His hand rises toward the scar behind his ear, then drops to his side."
          ]
        },
        {
          "id": "varon-free-form:b46",
          "kind": "spoken",
          "speaker": "VARON",
          "line": "Vena. I..."
        },
        {
          "id": "varon-free-form:b47",
          "kind": "stop",
          "text": "Give Saijah the next words. Never script her affection, rejection, kiss, pursuit, or realization. Hear any concrete invitation to stay before resolving his departure. After her response, play his actual farewell."
        },
        {
          "id": "varon-free-form:b48",
          "kind": "gmNote",
          "text": "IF GAELEN IS UNAVAILABLE / THE SCENE IS PHYSICALLY PREVENTED Preserve the real result. No posthumous cure or time rewind. If Varon was cured before disruption, it persists. If not, record TREATMENT PREVENTED and by what, rather than claiming the locked cure happened. This fate guard protects player actions; it is not an invitation to hide the scene until the encounter ends."
        },
        {
          "id": "varon-free-form:b49",
          "kind": "card",
          "title": "Current source and supersession notes",
          "items": [
            "- The older director's \"No personal cure promised\" and Dawn-defection   framing are superseded FOR THIS SCENE. Treatment and party retention   are separate decisions. Saijah is not his sole permitted rescuer. - Ylva, Bjorn and Mila are settled under the GM's current ruling. Do not   reopen their loyalty to create more recruitment scenes. - GEAR was persuaded by Davinia: his existing records contained the   relevant data; the ritual's supplemental observations were less useful   than working from those records while keeping the Lanterns as allies.   Do not replay his decision as a new appeal to affection or a promise.   Any separate research/officiant reward still requires its actual work. - Orion took skooma in the last fight. Preserve the GM's correction. - The array now has one shared health pool; GM-reported pickup 239.   The old five individual 300-HP trackers are historical, not this save.   The shared-pool disruption/weather conversion still needs its own   explicit prep reconciliation; this document does not invent thresholds. - Nora and other unresolved companions are NEXT design work. Nothing   here restores her parents or guarantees the contents of her gems.",
            "SOURCES GM's decisions in this conversation, 24 November 2026, are the authority for the locked future scene, Free Form premise, movement benefit, departure/warning, and GEAR clarification. Numeric implementation defaults above are NEW PREP, clearly separated from those decisions. The Narrative/chapter 30.txt:374-403 -- complete private pain/request scene. Npcs/Varon:4 -- repeated surgical changes; Breton is his current face. Npcs/new mythic dawn leader:153-183 -- genuine care; mutable nature. The Narrative/chapter 32.txt -- last played encounter, not this cure."
          ]
        },
        {
          "id": "varon-free-form:b50",
          "kind": "card",
          "title": "Dialogue audit — IX.0–8",
          "items": [
            "0: physical staging; private motivations are GM notes. 1: Gaelen's sincerity is sustained after acceptance/refusal. 2: questions, consent, and warning; no unearned lecture. 3: no meta-aware comments about the scene. 4: no interrupted performance. 5: no negation-and-reversal mic-drop or polished farewell stinger. 6: history sourced; new developments labelled future prep. 7: Varon seeks help/answers; Gaelen seeks consent; warning protects Orion. 8: speakers do not explain the rhetorical reason for speaking."
          ]
        },
        {
          "id": "varon-free-form:b51",
          "kind": "exit",
          "description": "Return to Varon’s treatment / ability card",
          "targetSceneId": "varon-free-form:cure"
        },
        {
          "id": "varon-free-form:b52",
          "kind": "exit",
          "description": "Return to the company’s aftermath",
          "targetSceneId": "bleeding-return:aftermath"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "next-session-prep",
        "Varon"
      ]
    },
    {
      "id": "bleeding-return:live",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "11 — The room moves again",
      "subtitle": "GEAR’s decision is settled. Continue from actual actions in the room.",
      "kind": "scene",
      "type": "set-piece",
      "blocks": [
        {
          "id": "varon-free-form:b53",
          "kind": "gmAlert",
          "text": "GEAR’S CHOICE ALREADY HAPPENED. Do not repeat the old practical-choice opening."
        },
        {
          "id": "varon-free-form:b54",
          "kind": "readAloud",
          "paragraphs": [
            "GEAR has chosen to work with you from the records he already holds. The fight around the anchors continues."
          ]
        },
        {
          "id": "varon-free-form:b55",
          "kind": "card",
          "title": "What actually persuaded GEAR — GM clarification",
          "items": [
            "ALREADY RESOLVED: Davinia pointed out that the relevant data was already in GEAR’s records. Working from it with the Lanterns was more useful than supplemental ritual observations and losing them as allies.",
            "Do not rerun his decision, make it about affection, or replace it with a generic promise. Separate research/officiant evidence remains whatever was actually obtained."
          ]
        },
        {
          "id": "varon-free-form:b56",
          "kind": "exit",
          "description": "Offer Varon real help",
          "targetSceneId": "varon-free-form:cure"
        },
        {
          "id": "varon-free-form:b57",
          "kind": "exit",
          "description": "Continue the live room",
          "targetSceneId": "bleeding-return:director"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "return-session"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-return:director",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "12 — Gaelen: live conversation director",
      "subtitle": "Answer the current player. Restore pressure through the choice in front of them.",
      "kind": "conversation",
      "type": "social",
      "blocks": [
        {
          "id": "bleeding-return:b37",
          "kind": "gmAlert",
          "text": "This is the live room, not a second entrance. The objective is the working. Each player can still negotiate, examine, fight, stop, or leave. Do not deliver every pitch as a roster."
        },
        {
          "id": "continuation-review:b43",
          "kind": "exit",
          "description": "Nora: approved direction and contact proposal",
          "targetSceneId": "continuation-review:nora"
        },
        {
          "id": "continuation-review:b44",
          "kind": "exit",
          "description": "Current rules decisions",
          "targetSceneId": "continuation-review:decisions"
        },
        {
          "id": "varon-free-form:b64",
          "kind": "exit",
          "description": "NEW: Varon — full unconditional help scene",
          "targetSceneId": "varon-free-form:cure"
        },
        {
          "id": "bleeding-return:b38",
          "kind": "readAloud",
          "paragraphs": [
            "Gaelen keeps one hand on the anchor. He turns his face toward the person speaking."
          ]
        },
        {
          "id": "bleeding-return:b39",
          "kind": "director",
          "director": {
            "npc": "Gaelen",
            "title": "What did the player just do?",
            "mustSay": [
              "Quiet Wish, once, mid-fight: “I want it to be perfect. Please... let it be perfect.”",
              "Shared zero: use shared-array shutdown; resolve Gaelen’s real escape attempt and surviving defenders separately."
            ],
            "mustSayNote": "Use current state and actual openings. GEAR settled; Ylva/Bjorn/Mila settled. Varon’s free cure and Nora’s contact require real Majors. Shared zero immediately neutralizes array/weather; no scene delays victory.",
            "always": [
              "Sincere. Answers the person who speaks. Gives a true objection its due.",
              "Keeps working. Never lies, threatens, attacks, or retaliates.",
              "Care is real on altered non-mortal architecture; never hollow, emotionless, secretly pretending, or a mask about to crack.",
              "Cannot promise separate selves or memories survive. Let that objection stand.",
              "Jasper and the assistants choose their allegiance; Gaelen does not own them."
            ],
            "beats": [
              "A Dawn member tightens a wire around an anchor; the shard gives a low note.",
              "Black sap moves another inch through a crack in the root.",
              "Red light reaches farther across the floor.",
              "One Dawn member takes over another's station.",
              "Jasper checks the next anchor's alignment.",
              "The chamber grows warmer; the vibration gets harder to ignore."
            ],
            "groups": [
              {
                "id": "start",
                "label": "Live loop"
              },
              {
                "id": "talk",
                "label": "Their argument"
              },
              {
                "id": "person",
                "label": "Whose stake?"
              },
              {
                "id": "exit",
                "label": "Action or outcome",
                "exit": true
              }
            ],
            "hubNodeId": "hub",
            "startNodeId": "hub",
            "personalNodeId": "personal",
            "nodes": [
              {
                "id": "welcome",
                "group": "start",
                "title": "Already played — entrance",
                "intent": "The party opens the bronze doors and enters.",
                "aim": "Invite them in. He is glad they came.",
                "must": [
                  "Do not replay the entrance or Jasper reveal. The recap has already restored them. Return to the hub."
                ],
                "info": [
                  "Then STOP. Ask the table: \"What do you do?\" Do not start a second speech.",
                  "If someone can read Daedric: the floor script repeats \"THE TOWER TOUCHES ALL THE MANTLES OF HEAVEN\" (module 1909)."
                ],
                "perf": [
                  "He does not turn around at first. He keeps turning the shard.",
                  "Jasper and the other Dawn members are visible at the stations, calm and working."
                ],
                "points": [
                  "Welcome read",
                  "Asked \"What do you do?\""
                ],
                "next": [
                  "hub"
                ]
              },
              {
                "id": "hub",
                "group": "start",
                "title": "WHAT DID THE PLAYERS DO?",
                "intent": "The center of the chart. Every node returns here.",
                "aim": "Pick the node closest to what the player just said or did.",
                "info": [
                  "Player acts → answer that person → one physical ritual beat → let the player respond. Combat keeps its established initiative. A spoken exchange does not buy another attack or silently suspend Jasper.",
                  "Use a fresh angle on an established argument, rather than repeating the opening speech. The recap has restored the history. Ask what the player proposes NOW. You do not need to deliver every node in order."
                ],
                "points": [],
                "next": [
                  "question",
                  "accuse",
                  "moral",
                  "rightworld",
                  "trust",
                  "abandon",
                  "aedra",
                  "jasper",
                  "personal",
                  "silence",
                  "ritual",
                  "attack",
                  "agree",
                  "refuse",
                  "combat"
                ]
              },
              {
                "id": "question",
                "group": "talk",
                "title": "Asks for information (who / what / why)",
                "intent": "\"Who are you?\" \"What are you doing?\" \"What do you want?\"",
                "aim": "Answer plainly and honestly. He wants them to understand before they decide.",
                "anchors": [
                  {
                    "text": "You're fighting three apocalypses at once. You know that, yes? Dragons, plagues, and the slow death of every root in the ground. And you're losing. Not because you're weak -- you are extraordinary. You're losing because the system you are defending was built to break.",
                    "source": "SOURCE",
                    "ref": "Gaelen sheet, opening quote"
                  },
                  {
                    "text": "I am not offering you power. I am offering you the chance to stop maintaining a machine that was designed to grind you down. That is all this is.",
                    "source": "SOURCE",
                    "ref": "Gaelen sheet, opening quote"
                  },
                  {
                    "text": "You're exhausted. I can see it in the way you carry your weapons.",
                    "source": "SOURCE",
                    "ref": "Gaelen sheet, source monologue"
                  }
                ],
                "info": [
                  "He is corrupting the Tower -- the Throat's root, one of the pillars holding the world up.",
                  "Five volcanic-glass anchors pin the wound open; three of them hold the tension (Jasper's journal).",
                  "The time distortion on the mountain is a side effect, not his goal (Gaelen sheet, re-staging note).",
                  "His aim: release the world from Aedric physics -- linear time, fragile flesh (source monologue).",
                  "He answers honestly if asked. He will not lie about what the ritual does."
                ],
                "replies": [
                  {
                    "say": "What happens to Skyrim if you finish?",
                    "ans": "The fixed laws loosen: time, flesh, death stop being a cage. He does not claim it is painless."
                  },
                  {
                    "say": "Why do you want to meet us?",
                    "ans": "Because they are living proof of what he describes: bled across the province holding a broken world together."
                  },
                  {
                    "say": "What happened to your arm?",
                    "ans": "SOURCE: \"People ask what happened to my hand. Nothing happened to my hand. Something happened to my understanding of what a hand is for.\""
                  },
                  {
                    "say": "Can we stop you?",
                    "ans": "Neutralize the linked array. Gaelen answers honestly about that physical vulnerability. The three-keystone structure in the journal is lore, not three new HP bars."
                  }
                ],
                "room": "Use only the surviving Dawn members at their actual stations. Esbern remains outside.",
                "points": [
                  "Named the three apocalypses",
                  "'Stop maintaining the machine'",
                  "Explained the Tower/anchors",
                  "Answered a follow-up honestly"
                ],
                "next": [
                  "moral",
                  "rightworld",
                  "jasper",
                  "ritual",
                  "personal"
                ]
              },
              {
                "id": "accuse",
                "group": "talk",
                "title": "Condemns his allegiance (Dawn / Dagon)",
                "intent": "\"You're Mythic Dawn.\" \"You serve Dagon.\"",
                "aim": "Admit it plainly. Ask them to judge what he says and does, not the name.",
                "anchors": [
                  {
                    "text": "I don't want to destroy you. Dagon is not a destroyer. He is just the one offering us the key.",
                    "source": "SOURCE",
                    "ref": "Gaelen sheet, source monologue"
                  },
                  {
                    "text": "Yes. I serve Dagon.",
                    "source": "DRAFT",
                    "ref": ""
                  }
                ],
                "info": [
                  "He is openly Dawn. He does not deny the order's history.",
                  "Gaelen and the Dawn are telling the truth; there is no hidden trick for the party to expose."
                ],
                "replies": [
                  {
                    "say": "The Mythic Dawn murdered an emperor / opened Oblivion.",
                    "ans": "He does not deny it. He asks whether that history answers anything he has said about this mountain."
                  },
                  {
                    "say": "Dagon is the Prince of Destruction.",
                    "ans": "SOURCE: \"Dagon is not a destroyer. He is just the one offering us the key.\""
                  }
                ],
                "room": "Esbern remains outside on watch. Only stage his reaction if a player has actually brought him in.",
                "points": [
                  "Admitted the Dawn openly",
                  "'Dagon offers the key'",
                  "Turned it back to what he actually said"
                ],
                "next": [
                  "esbern",
                  "moral",
                  "trust",
                  "refuse"
                ]
              },
              {
                "id": "moral",
                "group": "talk",
                "title": "Objects to the cost or harm",
                "intent": "They say the cure is worse than the disease.",
                "aim": "Concede that the cost is real. Show them the cost of the world as it is.",
                "anchors": [
                  {
                    "text": "The Aedra didn't give us life. They gave us physics. They trapped this realm in linear time and fragile flesh, and they convinced us to worship the very laws that keep us small and dying.",
                    "source": "SOURCE",
                    "ref": "source monologue"
                  },
                  {
                    "text": "Every time you cast a healing spell, every time you strike down one of Dagon's children, you aren't saving the world. You are just tightening the locks on your own cell.",
                    "source": "SOURCE",
                    "ref": "source monologue"
                  },
                  {
                    "text": "You're right that it will cost something. I've counted it. So has everyone working here.",
                    "source": "DRAFT",
                    "ref": ""
                  }
                ],
                "info": [
                  "He does not pretend the Unmaking is harmless.",
                  "He believes the present world is already an engine of suffering.",
                  "Mirror (your words, 9/26): Gaelen and the Dawn are dangerous because they are the same thing as the Lanterns.",
                  "The volunteers’ consent does not establish everybody else’s consent. Gaelen may defend his analogy, but he cannot erase that difference or guarantee memory/personhood. A good objection need not convert him to remain valid."
                ],
                "replies": [
                  {
                    "say": "People won't be themselves / we'd forget each other.",
                    "ans": "He cannot promise memory or separate selves survive, and he will not lie that they do. This is the argument that actually lands on him -- let it land."
                  },
                  {
                    "say": "You're choosing for everyone.",
                    "ans": "So do the Lanterns, every time they save Skyrim for people who never asked. He says so plainly, without scorn."
                  }
                ],
                "room": "Bjorn moves a step closer to Mila.",
                "points": [
                  "Conceded the cost is real",
                  "'Physics, not life'",
                  "'Tightening the locks'",
                  "Mirror: 'you choose for everyone too'"
                ],
                "next": [
                  "rightworld",
                  "personal",
                  "agree",
                  "refuse"
                ]
              },
              {
                "id": "rightworld",
                "group": "talk",
                "title": "Agrees with the problem, rejects the fix",
                "intent": "They agree with his diagnosis and reject his cure.",
                "aim": "Give the true point its due. Ask what they would do instead.",
                "anchors": [
                  {
                    "text": "What if the whole forest is trying to heal, and you keep telling it to stay still?",
                    "source": "SOURCE",
                    "ref": "sheet, to Saijah -- works for anyone"
                  },
                  {
                    "text": "Then tell me your fix. I'll listen.",
                    "source": "DRAFT",
                    "ref": ""
                  }
                ],
                "info": [
                  "He is genuinely interested in a better answer. He has not found one.",
                  "His conclusion came from evidence: his clan starved under the Green Pact rather than harm a plant (backstory).",
                  "Alfonso has already made this distinction. A new proposal changes the negotiation; it is not a failed persuasion check to rerun. Do not demand a complete cosmology before respecting a refusal."
                ],
                "replies": [
                  {
                    "say": "Fix it without ending it -- heal the roots, save the nodes.",
                    "ans": "He asks how long they can keep patching. Every victory preserves the same machine."
                  }
                ],
                "room": "Jasper looks up from his anchor. He was where they are once.",
                "points": [
                  "Conceded they're right about the world",
                  "Asked for their alternative",
                  "Told the Green Pact famine"
                ],
                "next": [
                  "moral",
                  "personal",
                  "agree",
                  "refuse"
                ]
              },
              {
                "id": "trust",
                "group": "talk",
                "title": "Doubts his honesty or motives",
                "intent": "They doubt his honesty.",
                "aim": "He doesn't ask them to trust the name. He points to what he has shown them and to Jasper.",
                "anchors": [
                  {
                    "text": "I took a knife to my own true name to cut away those limits. I removed the parts of my soul that kept me static. The surgery changed me. What is left behind is not what I was. But it is free.",
                    "source": "SOURCE",
                    "ref": "source monologue"
                  },
                  {
                    "text": "Ask Jasper what happened to him.",
                    "source": "DRAFT",
                    "ref": ""
                  }
                ],
                "info": [
                  "He has not lied to them and will not.",
                  "Jasper is living evidence: the Dawn really rescued him in Winterhold."
                ],
                "replies": [
                  {
                    "say": "Then show us.",
                    "ans": "He lifts the graft arm -- not a threat, evidence (monologue stage direction)."
                  }
                ],
                "room": "Turn attention to Jasper. His player can answer.",
                "points": [
                  "Told of cutting his own true name",
                  "Pointed to Jasper"
                ],
                "next": [
                  "jasper",
                  "moral",
                  "refuse"
                ]
              },
              {
                "id": "abandon",
                "group": "talk",
                "title": "Appeals to duty / people who need them",
                "intent": "They say people depend on the Lanterns.",
                "aim": "He says the opposite: put down a weight they were never meant to carry.",
                "anchors": [
                  {
                    "text": "You have suffered enough for a stolen, stagnant realm that demands your constant sacrifice just to remain exactly as it is. You don't have to carry this burden anymore.",
                    "source": "SOURCE",
                    "ref": "source monologue"
                  },
                  {
                    "text": "Please. Put down your weapons. Let the Unmaking heal us.",
                    "source": "SOURCE",
                    "ref": "source monologue -- 'Please' is the most important word"
                  }
                ],
                "info": [
                  "'Please' is how his altered architecture says something matters beyond logic (sheet GM note)."
                ],
                "replies": [
                  {
                    "say": "We protect people. That's who we are.",
                    "ans": "He asks who protects them. Who asked them to bleed for this."
                  }
                ],
                "room": "Varon's hand goes to the scar behind his ear.",
                "points": [
                  "'You don't have to carry this anymore'",
                  "Said 'Please'"
                ],
                "next": [
                  "personal",
                  "agree",
                  "refuse"
                ]
              },
              {
                "id": "aedra",
                "group": "talk",
                "title": "Defends the gods / the existing order",
                "intent": "They defend the gods.",
                "aim": "He agrees the Aedra aren't cruel. He doesn't hate them. He sees their order as a cage.",
                "anchors": [
                  {
                    "text": "You see a tree that has stood unchanging for a thousand years and you call it sacred. You call it nature. I look at it and I see a prisoner. We all are.",
                    "source": "SOURCE",
                    "ref": "source monologue"
                  },
                  {
                    "text": "I don't hate them.",
                    "source": "DRAFT",
                    "ref": ""
                  }
                ],
                "info": [
                  "He does not hate stasis -- hatred needs wiring he no longer has. He sees it as a problem and proceeds to solve it (sheet).",
                  "To him true nature is mutable; a tree that holds one shape a thousand years is 'arrested mid-sentence'."
                ],
                "replies": [
                  {
                    "say": "Kynareth / Arkay answered me.",
                    "ans": "He is glad for them. Jasper prayed to Arkay for three days and nobody answered."
                  }
                ],
                "room": "Saijah's migraine pulses near the root.",
                "points": [
                  "'Not hatred -- a cage'",
                  "Unchanging tree = prisoner"
                ],
                "next": [
                  "saijah",
                  "jasper",
                  "moral"
                ]
              },
              {
                "id": "jasper",
                "group": "talk",
                "title": "Engages Jasper",
                "intent": "Someone recognizes Jasper, asks about him, or speaks to him.",
                "aim": "Tell the truth: the Dawn rescued Jasper, and Jasper gave himself to it. Gaelen does not own him.",
                "must": [
                  "Jasper has already revealed himself; Davinia recognized him. Let the guest player answer now. No second reveal."
                ],
                "anchors": [
                  {
                    "text": "He made his choice after the Dawn found him. You'd have to ask him why.",
                    "source": "DRAFT",
                    "ref": ""
                  },
                  {
                    "text": "He was freezing in a snow-drift in Winterhold, and the Dawn found him.",
                    "source": "DRAFT",
                    "ref": ""
                  }
                ],
                "info": [
                  "They left him in the Pale Lady's crypt thinking he was dead. Three days crawling, praying to Arkay, nobody answered (journal).",
                  "The Dawn pulled him from a snow-drift in Winterhold. He WAS rescued -- literally true, not just his belief.",
                  "He gave himself to the DAWN, not to Gaelen. Gaelen interprets the Dawn; he doesn't own anyone (your words).",
                  "Do NOT use the module's 'secret Dagon devotee in life' or 'he is gone / vessel' line -- both retired."
                ],
                "replies": [
                  {
                    "say": "Come home with us.",
                    "ans": "Jasper's player answers. There is nothing to rescue him from."
                  },
                  {
                    "say": "Were you forced?",
                    "ans": "No. Gaelen says so; Jasper says so."
                  }
                ],
                "room": "Jasper is the guest player. Let them speak. Dawn members keep working.",
                "points": [
                  "Davinia/Ismara got the recognition first",
                  "Winterhold rescue told",
                  "'He chose the Dawn, not me'"
                ],
                "next": [
                  "trust",
                  "moral",
                  "combat"
                ]
              },
              {
                "id": "personal",
                "group": "talk",
                "title": "Makes it personal (pick the person)",
                "intent": "A player raised their own wound, or Gaelen addresses the person who just spoke.",
                "aim": "Speak to the wound the player put in the room. Not a speech about the character.",
                "info": [
                  "He speaks to one person at a time, closely, like asking for a private word."
                ],
                "points": [],
                "next": [
                  "saijah",
                  "davinia",
                  "alfonso",
                  "orion",
                  "gear",
                  "varon",
                  "ylva",
                  "bjorn",
                  "mila",
                  "esbern"
                ]
              },
              {
                "id": "silence",
                "group": "talk",
                "title": "Hesitates / says nothing",
                "intent": "Nobody answers. The table stalls.",
                "aim": "Let the silence sit. Then speak to one visible person, not the room.",
                "anchors": [
                  {
                    "text": "Take your time. I'll wait for you.",
                    "source": "DRAFT",
                    "ref": ""
                  }
                ],
                "info": [
                  "Do one ritual beat. Then open the node of whoever looks most affected."
                ],
                "room": "Pick one ritual beat.",
                "points": [
                  "Let silence sit",
                  "Addressed one person"
                ],
                "next": [
                  "ritual",
                  "personal"
                ]
              },
              {
                "id": "ritual",
                "group": "talk",
                "title": "Examines the ritual",
                "intent": "They study the anchors, root, sap.",
                "aim": "Show only what their action reveals. The work never pauses for conversation.",
                "info": [
                  "One shared pool, 239 remaining. DR10. Counter-note Major/Hard Magic (-4)/100 bypass. Area effect damages pool once. Shared zero disrupts the working and ends weather; no individual anchor thresholds.",
                  "Combat already active. Touching an anchor is not permission to restart initiative. The alarm is weather, not an instant ritual-completion clock."
                ],
                "points": [],
                "next": [
                  "combat"
                ]
              },
              {
                "id": "attack",
                "group": "exit",
                "title": "Attacks Gaelen himself",
                "intent": "Someone hits Gaelen.",
                "aim": "He does not retaliate or defend himself. He keeps talking.",
                "info": [
                  "Combat is already active. Preserve the current initiative. Gaelen does not retaliate; resolve the attack against his actual defenses. Jasper and the station keepers choose their own responses on their available actions."
                ],
                "room": "Gaelen answers the attacker. Use the actual positions and available reactions of defenders; no free new interception.",
                "points": [
                  "Took the blow without retaliating"
                ],
                "next": [
                  "hub",
                  "combat"
                ]
              },
              {
                "id": "agree",
                "group": "exit",
                "title": "Sides with him",
                "intent": "A player sides with Gaelen.",
                "aim": "No trick. He meant every word.",
                "info": [
                  "Ask each player what they physically do. Support, a truce, withdrawal and continued opposition are distinct actions.",
                  "Esbern remains outside. Bjorn protects Mila; GEAR can study without joining; Varon receives an on-camera chance to choose. Jasper’s guest player controls his response."
                ],
                "points": [
                  "Asked what they physically do",
                  "Resolved each NPC"
                ],
                "next": [
                  "esbern",
                  "gear",
                  "varon",
                  "bjorn",
                  "combat"
                ]
              },
              {
                "id": "refuse",
                "group": "exit",
                "title": "Refuses and moves to stop him",
                "intent": "\"No.\" and they move.",
                "aim": "He accepts it without anger or pleading, and returns to the work.",
                "anchors": [
                  {
                    "text": "All right. I'm sorry.",
                    "source": "DRAFT",
                    "ref": ""
                  }
                ],
                "info": [
                  "The refusal already happened. Keep the current initiative. Gaelen accepts the current answer and continues his work; he does not restart combat or receive a new attack."
                ],
                "points": [
                  "Accepted refusal calmly"
                ],
                "next": [
                  "combat"
                ]
              },
              {
                "id": "combat",
                "group": "exit",
                "title": "Moves against the ritual = COMBAT",
                "intent": "Anchor attacked/touched, spiral entered, Jasper or a Dawn member attacked, or refusal + movement.",
                "aim": "Gaelen keeps working and talking. He never attacks.",
                "must": [
                  "Quiet Wish, once, overheard by a PC physically nearest Gaelen while attention is on Jasper: “I want it to be perfect. Please... let it be perfect.”",
                  "At shared zero, use the shared-array shutdown outcome immediately. Living defenders and Gaelen’s actual fate remain separate. Do not delay for missed dialogue."
                ],
                "info": [
                  "Jasper (guest player) goes for a TPK; the Dawn members fight with him (you run them).",
                  "Use the runsheet's combat manager for anchors and Tempo.",
                  "Gaelen answers anyone who talks to him mid-fight."
                ],
                "points": [
                  "Quiet Wish delivered",
                  "Escape read"
                ],
                "next": [
                  "hub"
                ]
              },
              {
                "id": "saijah",
                "group": "person",
                "title": "Saijah",
                "intent": "Pain, Kynareth, the migraine, the skooma crash.",
                "aim": "Speak to the burden she carries. Don't mock Kynareth.",
                "anchors": [
                  {
                    "text": "You feel the roots dying. I know -- I can see it in the way you hold your head, the way you wince when you face southeast. You think the Green is asking you to save it. What if it is asking you to let it change? You are a healer. You know what healing does. It does not preserve -- it replaces. What if the whole forest is trying to heal, and you keep telling it to stay still?",
                    "source": "SOURCE",
                    "ref": "Gaelen sheet, key dialogue"
                  }
                ],
                "info": [
                  "She refused Hircine's offer of silence in Ch.30. He can ask why she chooses the pain.",
                  "Saijah senses first that he is alive, sincere, and 'not like her' (sheet)."
                ],
                "room": "Varon’s actual need can bring her into V1. She can help him or respect his choice; affection alone does not postpone relief.",
                "points": [
                  "Healing/replace argument",
                  "Named the migraine"
                ],
                "next": [
                  "varon",
                  "hub"
                ]
              },
              {
                "id": "davinia",
                "group": "person",
                "title": "Davinia / Ismara",
                "intent": "The crown, the shared body, what was given up.",
                "aim": "Davinia is fronting at pickup. Address whoever actually speaks; never switch her to Ismara for convenience.",
                "anchors": [
                  {
                    "text": "You traded your breathing for power. Every inhale is an act of will now. You already understand that the natural state was a limitation. You have just not followed that understanding all the way to its end yet.",
                    "source": "SOURCE",
                    "ref": "Gaelen sheet, key dialogue (to Davinia)"
                  }
                ],
                "info": [
                  "He speaks to what is visible, not every private detail. He asks when unsure.",
                  "Her defense was already framed as self-protection; Gaelen answered with her sacrifices for friends. Now ask whether she wants to keep paying that cost, rather than repeating the accusation. Her patron conversation remains private."
                ],
                "points": [
                  "Breathing line"
                ],
                "next": [
                  "jasper",
                  "hub"
                ]
              },
              {
                "id": "alfonso",
                "group": "person",
                "title": "Alfonso",
                "intent": "The soul outside the body.",
                "aim": "Recognize the choice without claiming they're the same. Give his player the floor.",
                "anchors": [
                  {
                    "text": "You moved your soul into a sword. You stepped outside the body the Aedra gave you and you kept going. We are not so different. You did it to survive. I did it because surviving was not sufficient.",
                    "source": "SOURCE",
                    "ref": "Gaelen sheet, key dialogue"
                  }
                ],
                "info": [
                  "Alfonso walks in his obsidian body now.",
                  "Whatever Alfonso answers, however long it takes, is his (module).",
                  "Alfonso already accepts the diagnosis but rejects change without his name on it. Treat that as an offered condition: ask what he would change in the working. Do not reset him to “you moved your soul” as though he never answered. Agreement on methods is not consent to the whole Unmaking."
                ],
                "room": "Ylva watches Alfonso's answer.",
                "points": [
                  "'Not so different'"
                ],
                "next": [
                  "ylva",
                  "hub"
                ]
              },
              {
                "id": "orion",
                "group": "person",
                "title": "Orion",
                "intent": "The Ring, Valerius, the Brotherhood, Molag Bal.",
                "aim": "Offer a world where those tethers lose their anchor. No new master.",
                "anchors": [
                  {
                    "text": "How many masters can one person serve before the word choice stops meaning anything?",
                    "source": "SOURCE",
                    "ref": "FIRE_B_SESSION_RUNSHEET.html:1740"
                  },
                  {
                    "text": "How many people have a claim on you right now? When this is finished, none of them will.",
                    "source": "DRAFT",
                    "ref": ""
                  }
                ],
                "info": [
                  "Gaelen can smell the Molag Bal taint (sheet).",
                  "He does not threaten to remove the Ring. Orion decides.",
                  "Nora may notice the danger in what he says.",
                  "This personal pitch has not yet landed in recorded play. Address the visible claims/ring, not a public list of his private agreements. Do not promise Gaelen can individually sever the ring. Nora asks Orion what he wants, not explains tonal architecture to him.",
                  "Offer this on the first natural opening after Orion acts, even if he asks no lore question. Address Orion; leave the private Molag Bal conversation private. If he refuses or keeps fighting, accept that answer. No compulsory second refusal scene."
                ],
                "points": [
                  "Named the claims on him"
                ],
                "next": [
                  "hub"
                ]
              },
              {
                "id": "gear",
                "group": "person",
                "title": "GEAR",
                "intent": "The Dwemer disappearance -- your approved angle.",
                "aim": "His choice is settled. Support the agreed work from existing records; track additional evidence separately.",
                "anchors": [],
                "info": [
                  "ALREADY RESOLVED: Davinia pointed out that the relevant data was already in GEAR’s records. Working from it with the Lanterns was more useful than supplemental ritual observations and losing them as allies.",
                  "Do not rerun his decision, make it about affection, or replace it with a generic promise. Separate research/officiant evidence remains whatever was actually obtained."
                ],
                "room": "Address the PC handling the actual study. Davinia made the recorded argument; do not replay it as Ismara’s new persuasion attempt.",
                "points": [
                  "Existing-data agreement honored",
                  "Actual further research recorded"
                ],
                "next": [
                  "hub"
                ]
              },
              {
                "id": "varon",
                "group": "person",
                "title": "Varon",
                "intent": "The body cut apart and rebuilt to serve.",
                "aim": "Freely help the man asking. Cure and retention are separate. No defection bargain.",
                "anchors": [],
                "info": [
                  "Open V1 for the complete exchange, consent terms, effective-now PC alternatives, actual cure and Free Form progression. Do not improvise from the retired no-personal-cure node.",
                  "Gaelen helps even if Varon stays with the Lanterns and continues opposing him. No oath, debt, concealed price, emotional mutilation or withdrawal of the cure.",
                  "Varon discloses his own private request to Alfonso. Gaelen does not know it by authorial omniscience.",
                  "Unless the party actually helps him now, Varon accepts the treatment. A promise or persuasion roll does not postpone it. Resolve physical interference as actual interference, not loyalty.",
                  "Breton resting image; freedom of form develops through practice. Immediate 3 total Minors. Use V1’s full learning card; no instant unrestricted disguise.",
                  "If he leaves afterward, use V2: Valenwood, warning Orion, awkward farewell with Saijah. He does not join the Dawn."
                ],
                "room": "His hand at the ear scar is visible to Saijah/Alfonso. Give them the next action. Use the linked V1 scene.",
                "points": [
                  "Help offered without allegiance",
                  "Real immediate alternative heard",
                  "Consent and complete terms",
                  "Actual cure recorded",
                  "Retention separate"
                ],
                "next": [
                  "saijah",
                  "hub"
                ]
              },
              {
                "id": "ylva",
                "group": "person",
                "title": "Ylva",
                "intent": "Judgment: the Companions cast her out.",
                "aim": "Settled companion: practical care and actual reactions, without another recruitment attempt.",
                "anchors": [],
                "info": [
                  "Ylva REFUTES HIM HERSELF: Alfonso is the one person who never judged her, and Gaelen condemning the whole world is itself a judgment (your words).",
                  "The Companions are not dead -- Jorrvaskr exists; she was kicked out.",
                  "SETTLED for this encounter: do not reopen loyalty. The Lanterns already met this companion’s immediate need."
                ],
                "room": "Keep this companion’s next action connected to a PC and the actual room. Their loyalty is not reopened.",
                "points": [
                  "Made the judgment argument"
                ],
                "next": [
                  "alfonso",
                  "hub"
                ]
              },
              {
                "id": "bjorn",
                "group": "person",
                "title": "Bjorn",
                "intent": "Mable, bereavement, and the people beside him.",
                "aim": "Settled companion: practical care and actual reactions, without another recruitment attempt.",
                "anchors": [],
                "info": [
                  "Bjorn resists even if nobody says anything (your words). He protects Mila first.",
                  "The party doesn't know who his late wife was -- don't name her.",
                  "Never name a late wife or the reason for his rejuvenation. Never claim the ritual resurrects Mable.",
                  "SETTLED for this encounter: do not reopen loyalty. The Lanterns already met this companion’s immediate need."
                ],
                "room": "Keep this companion’s next action connected to a PC and the actual room. Their loyalty is not reopened.",
                "points": [
                  "No-more-loss promise"
                ],
                "next": [
                  "mila",
                  "hub"
                ]
              },
              {
                "id": "mila",
                "group": "person",
                "title": "Mila",
                "intent": "Safety, being left behind.",
                "aim": "Settled companion: practical care and actual reactions, without another recruitment attempt.",
                "anchors": [],
                "info": [
                  "Her questions are the rebuttal: \"Does Mable come with us?\" \"Do we remember?\" \"Who takes care of us?\" He will not lie answering.",
                  "NEVER mention her mother's death -- nobody knows it.",
                  "Route her concrete question to the PC she is beside: does Mable come, do we remember, who looks after us? Give the player the response before Gaelen answers any follow-up.",
                  "SETTLED for this encounter: do not reopen loyalty. The Lanterns already met this companion’s immediate need."
                ],
                "room": "Keep this companion’s next action connected to a PC and the actual room. Their loyalty is not reopened.",
                "points": [
                  "Answered her questions honestly"
                ],
                "next": [
                  "bjorn",
                  "hub"
                ]
              },
              {
                "id": "esbern",
                "group": "person",
                "title": "Esbern",
                "intent": "The Blade; the ancient enemy.",
                "aim": "Gaelen mourns that Esbern is bound to the Blades' worldview. Esbern does not mourn him.",
                "anchors": [
                  {
                    "text": "You've given the Blades your whole life. I'm sorry it's still theirs.",
                    "source": "DRAFT",
                    "ref": ""
                  }
                ],
                "info": [
                  "He is a Blade; not recruitable by Gaelen. If brought in, he can urge opposition. His actual action still occurs in initiative, not as a compulsory authorial veto."
                ],
                "room": "Esbern remains outside on watch unless a player actually brings him in. Do not stage a new interruption or anchor attack through him from off-screen.",
                "points": [
                  "Mourned Esbern's allegiance"
                ],
                "next": [
                  "hub"
                ]
              }
            ]
          }
        },
        {
          "id": "bleeding-return:b40",
          "kind": "card",
          "title": "The remaining live arguments",
          "items": [
            "ORION: claims on his body and will; offer of freedom is newly personal. Nora’s stake is whether he chooses freedom she can share. Ask her question through Orion, never give her his deduction.",
            "ALFONSO: he has already stated his authorship condition. What part does he want his name on? Gaelen can take an actual alternative seriously. Varon’s treatment promise makes his power to change someone immediate.",
            "DAVINIA: chosen sacrifice vs what is taken from her. She is at the surface now, with Ismara’s private influence still private. A PC may raise consent and personhood; do not declare a resolution.",
            "SAIJAH: healing replaces living material, but does that authorize abolishing the conditions for life? Her refusal of Hircine already happened. Varon’s body and pain make the cost personal without replaying the doorway.",
            "GEAR: concrete knowledge, not a new purpose. The party can preserve evidence while stopping the working. Let them invent the practical solution.",
            "BJORN/MILA: individual memory and care expose what Gaelen cannot guarantee. YLVA: already stayed with Alfonso; do not reroll her loyalty just to replay an argument.",
            "Gaelen’s admission that memory/separate selves may be lost is an honest limit, not a lie-detector win or instant ideological conversion. He may listen and still proceed."
          ]
        },
        {
          "id": "bleeding-return:b41",
          "kind": "exit",
          "description": "Back to the fight and study",
          "targetSceneId": "bleeding-return:combat"
        },
        {
          "id": "bleeding-return:b42",
          "kind": "exit",
          "description": "They change sides, negotiate limits, or leave",
          "targetSceneId": "bleeding-return:endings"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "return-session"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-return:combat",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "13 — The working: live combat and study",
      "subtitle": "Anchors first. GEAR data second. Speakers remain in the same room.",
      "kind": "combat",
      "type": "combat",
      "blocks": [
        {
          "id": "continuation-review:b129",
          "kind": "gmAlert",
          "text": "239 SHARED. DR10. Counter-note Major/Hard Magic (-4)/100 bypass. AoE counts once against linked pool; separate attacks count separately. Zero shuts down working and weather. Use Varon and Nora at actual early openings, without granting parallel ritual progress."
        },
        {
          "id": "continuation-review:b132",
          "kind": "card",
          "title": "Needles — at point of use",
          "items": [
            "TABLE-ESTABLISHED BASE Four needles were launched in one volley. Each had its own Magic attack roll. Three hits produced 24 fire damage as ONE combined hit, applying the victim's DR once. Successful needles lodge. Three needles permitted a basic ten-foot downward yank. Four were identified as the threshold for greater control. Do not restore the old one-needle attack cap.",
            "GM'S SUBSEQUENT DESIGN RULING Basic control at three or fewer uses Jasper's Magic roll alone. Fine control is contested: victim's Might against Jasper's Magic. Successful resistance prevents the commanded movement but causes irreducible tearing damage. These are future rules, not actions already played in Chapter 32.",
            "TONIGHT -- APPROVED LADDER / EXECUTION CARD Summon: existing Bonus, 5 FP; the swarm is already summoned. Volley: Major, up to FOUR needles total, allocated before rolling, 30-foot range and line of sight. Roll Magic separately per needle. Each successful needle adds 8 fire before that victim's mitigation. Group hits by victim; apply DR once to each victim's combined volley. New needles lodge even if armor absorbs the fire, matching the volley/control distinction.",
            "One lodged needle: basic pull up to 10 feet toward Jasper. Two: horizontal pull up to 10 feet in a chosen direction. Three: pull up to 10 feet in any direction, including down. Each basic command is ONE Minor, ONE victim, Jasper's Magic roll only; failed roll produces no movement or new damage. These direction distinctions and the Minor cost are tonight’s implementation; only the played three-needle downward yank is recovered table fact.",
            "Four: precise limb command, such as opening a hand or releasing an item. Five: direct the whole body's movement up to 10 feet. Six or more: compel one ordinary weapon attack against a target in that victim's actual reach. Each fine command is ONE Major against ONE victim. Jasper rolls Magic; victim rolls Might. A basic pull remains a basic command even with six needles: extra needles never automatically add a contest to it.",
            "Opposed resolution: Jasper fails -- no control and no tearing. Jasper succeeds and victim fails -- command happens. Both succeed -- lower d20 wins under the GM guide. Tie: victim holds. If the victim successfully resists a successful fine command, take 8 irreducible damage once for that command, irrespective of needle count. No tearing on a failed Jasper roll. Eight irreducible resistance damage is approved by the GM.",
            "An induced attack uses the victim's normal attack roll and ordinary weapon damage. No forced spells, FP expenditure, power attacks, automatic critical, extra attacks, or spending the victim's future action budget. Physical obstructions and actual reach still matter. No movement through solid walls. Falling uses the existing falling rule, not free added fire.",
            "Removal: one Minor removes one lodged needle. Recall: existing Free; recalled needles leave the body and stop counting, without free damage. Record counts per victim. No assumed starting count from an uncertain transcript attribution. No new upkeep or extra damage per lodged needle. Jasper's bought Tempo supplies action slots, not multiplied Bonus/Free actions or a multiplied volley cap inside a single Major. The existing absorption-triggered Bonus needle attack launches ONE needle, with its own Magic roll, range and 8 fire; it is not another four-needle Major volley. This is the absorption-trigger execution, distinct from the Major volley.",
            "PLAYER INFORMATION -- SAY BEFORE THE NEXT VOLLEY/COMMAND Before the next use, disclose the entire ladder, action costs, resistance, tearing damage, removal, range and recall. Players must know what an additional needle changes and how to remove one. Give each victim their actual count. Keep Jasper's unrelated private resources out of the handout."
          ]
        },
        {
          "id": "continuation-review:b133",
          "kind": "card",
          "title": "Varon / Nora — action accounting",
          "items": [
            "Varon cure: Major, touch, willing patient, 8 FP; permanent freedom from surgical pain, three TOTAL Minors; no HP/FP refill. Existing scene and PC alternatives preserved.",
            "Nora contact: Major, touch to willing Nora’s gem, 8 FP, further Majors maintain; stop on release, loss of consciousness or a Major used elsewhere. Every response consumes parental integrity. No ritual progress during either Major. Use full N1 for observable beats and closure."
          ]
        },
        {
          "id": "bleeding-return:b44",
          "kind": "readAloud",
          "paragraphs": [
            "The crack in the damaged shard shines red. The channels from the other anchors still meet beneath Gaelen’s hand. Each time he turns the obsidian, the note under the floor changes."
          ]
        },
        {
          "id": "continuation-review:b38",
          "kind": "exit",
          "description": "A — shared-array decision",
          "targetSceneId": "continuation-review:decisions"
        },
        {
          "id": "continuation-review:b39",
          "kind": "exit",
          "description": "B — complete needle rules",
          "targetSceneId": "continuation-review:needles"
        },
        {
          "id": "continuation-review:b40",
          "kind": "exit",
          "description": "C — Nora contact design",
          "targetSceneId": "continuation-review:nora"
        },
        {
          "id": "bleeding-return:b198",
          "kind": "card",
          "title": "Tonight’s dramatic throughline — opportunities, not a compulsory script",
          "items": [
            "GEAR resolved last session through Davinia’s argument about existing data and useful allies. Begin the new Varon opportunity instead of replaying his choice.",
            "FIRST ORION OPENING: offer the claims/freedom question from his director node. This pitch was not delivered last session. Give Orion the floor; Nora cannot answer for him. Mark his response, including a refusal to engage.",
            "VARON: use V1. Immediate unconditional cure unless effective help now; party response determines retention, never automatic Dawn defection.",
            "WHEN MEMORY/CONSENT COMES UP: Gaelen must own the uncertainty about remembered people and separate selves. Hear the PC’s answer. Mila may ask her nearby PC “Do we remember?”; do not stage an NPC debate that answers it for them.",
            "MID-FIGHT: Quiet Wish once, overheard by a physically nearby PC while attention is on Jasper. The line is said over the work, not performed to the party.",
            "AT SHARED ZERO: honor the linked shutdown immediately, even if a companion beat has not happened. Resolve surviving opponents; Gaelen’s fate and any real counter to escape remain live."
          ]
        },
        {
          "id": "bleeding-return:b57",
          "kind": "combat",
          "combat": {
            "title": "Anchors · current state · GEAR’s evidence",
            "objective": "Neutralize the shared array: 239 remaining. DR10. Counter-note Major/Hard Magic (-4)/100 bypass. One AoE hits pool once. Zero shuts down array and weather; resolve survivors and Gaelen separately.",
            "statusFields": [
              {
                "id": "return-field:pickup",
                "label": "Pickup verified",
                "initial": "NO — enter the table’s save first"
              },
              {
                "id": "return-field:zone",
                "label": "Current weather",
                "initial": "Restore actual weather zone. Weather ends at shared zero."
              },
              {
                "id": "return-field:jasper",
                "label": "Jasper currentHP / FP",
                "initial": "Enter his saved totals — maxima are not current"
              },
              {
                "id": "return-field:gear-intact",
                "label": "GEAR intact scan",
                "initial": "Not yet"
              },
              {
                "id": "return-field:gear-released",
                "label": "GEAR released scan",
                "initial": "Not yet"
              },
              {
                "id": "return-field:gear-sample",
                "label": "GEAR fragment recovered",
                "initial": "Not yet"
              },
              {
                "id": "return-field:quiet",
                "label": "Quiet Wish",
                "initial": "Not yet overheard"
              },
              {
                "id": "return-field:clock",
                "label": "Unopposed work / alarm",
                "initial": "Alarm paused during recap; no recovered remainder"
              },
              {
                "id": "return-field:stations",
                "label": "Station state",
                "initial": "Verify survivors and real stations; Chapter 32 includes keeper deaths."
              },
              {
                "id": "return-field:reconstruction",
                "label": "Agreed reconstructions",
                "initial": "Record any reconstructed numbers here"
              },
              {
                "id": "return-field:orion-pitch",
                "label": "Orion freedom pitch / response",
                "initial": "Not yet offered"
              },
              {
                "id": "return-field:varon-choice",
                "label": "Varon — cure / retention",
                "initial": "Use V1 outcome fields; neither event has happened yet"
              },
              {
                "id": "return-field:identity-question",
                "label": "Memory / separate selves objection",
                "initial": "Not yet raised"
              },
              {
                "id": "return-field:escape-delivered",
                "label": "Gaelen escape delivered",
                "initial": "No — deliver once if alive at disruption"
              },
              {
                "id": "varon-free-form:shared-pool",
                "label": "Shared obelisk pool — GM reported",
                "initial": "239 remaining; maximum not reconstructed"
              },
              {
                "id": "continuation-review:needles",
                "label": "Lodged needles by actual victim",
                "initial": "Verify actual counts; do not infer an uncertain target"
              }
            ],
            "trackers": [],
            "tierNote": "Roll current character’s turn manually. No tierTableId is bound: Advance round must NOT assign a single Tempo to everyone. Full zone/horror card is immediately below.",
            "cards": [
              {
                "id": "return-jasper-card",
                "title": "Jasper — guest player",
                "controller": "player",
                "items": [
                  "PICKUP: Chapter 32 supersedes the old second-turn boundary. Enter Jasper’s actual HP/FP, potions, spent powers and defense duration. Daedra Flesh was identified during play; a later “Dragonhead” transcription does not verify Dragonhide. Two FP potions and four HP potions were earlier stock, not confirmed remaining stock. Burning Heart still prevents external HP healing.",
                  "Might4 / Agility6 / Magic19 / Guile12. Hollow Heart: each enemy starting a turn within15ft loses2FP; Jasper gains those FP without a cap. No invented FP gain for creatures that have no FP left.",
                  "Guest player chooses Jasper’s words, targets, and decisions. His intended objective is lethal; protect the anchors when disruption is imminent, protect Gaelen if directly threatened, otherwise hunt a decisive target. Gaelen never orders an attack. Array shutdown does not automatically kill Jasper.",
                  "Full spell costs, defenses, needles, personal Tempo, and absorption rules: expand the Jasper card directly below these controls."
                ]
              },
              {
                "id": "return-assistants-card",
                "title": "Dawn station keepers — GM",
                "controller": "gm",
                "items": [
                  "TEMPLATE ONLY, not current survivors: originally four station keepers (six presences total with Gaelen/Jasper). Preserve actual map pieces if the GM placed a different number. Might18 / Agility16 / Magic14 / Guile8; HP160 each, DR16, FP0. MasterTL1 row is already scaled: do not multiply again.",
                  "Each normally has1Major+1Minor, modified by chosen mountain Tempo while graft intact. They use their Major maintaining their actual station; this does not heal anchors, increase theirDR, or add a secret countdown. Minor moves/repositions. A keeper forced off station can fight but cannot also maintain it.",
                  "Tool attack: Major, reach5ft, Might18,33 physical before DR. Limited interpose and graft rules are expanded in the keeper card directly below."
                ]
              },
              {
                "id": "return-gear-card",
                "title": "GEAR — live study",
                "items": [
                  "On GEAR’s actual turn: intact scan Major,6FP,60ft line of sight. Released-anchor scan another Major,6FP. Retrieve an obsidian sample at reach with Minor or accept one from an ally. Study can happen during the fight.",
                  "Record all three evidence fields. Spend12FP from his current pool. If insufficient, he reports the shortage; use an actual recharge or another agreed solution, not a refill.",
                  "The party can attack a different anchor during his scan. Intact data remains after that anchor breaks. A released scan after disruption is valid. If every intact anchor is lost first, retain partial data without the full officiant unlock.",
                  "Scanner benefit: announce actual integrity/DR; next ally attack against that target has Advantage. The study neither repairs nor accelerates the working. Reward: competence for the future Razor procedure, not the answer to the Dwemer disappearance."
                ]
              },
              {
                "id": "return-gaelen-card",
                "title": "Gaelen — never an attacking combatant",
                "items": [
                  "Answers one PC and keeps working. Quiet Wish once, when a nearby PC can overhear while attention is on Jasper. No attacking spell, Nymic Scream, summons, or old Eldergleam combat phases.",
                  "If hit: HP40,FP35; DR22 physical/23 spells; Might8,Agility17,Magic21,Guile15. Start-turn regeneration5; Burning doubles it; Frost or Saijah’s Purifying Strike stops next regeneration. First0: Avoid Death→5. Cornered, he attempts early phase; resolve an actual player counter.",
                  "Early escape before the array is neutralized leaves the working active. Use the early escape ending, not an earned-shutdown paragraph. If players earn his death, it stands."
                ]
              }
            ],
            "triggers": [
              {
                "id": "tonight:nora-opening",
                "condition": "Gaelen’s first real opportunity with Nora and Orion/Alfonso in hearing; do not hide behind a question gate",
                "blocks": [
                  {
                    "id": "continuation-review:b130",
                    "kind": "gmNote",
                    "text": "Nora asks for help. Use actual actions/resources and pause for players. No coerced defection and no recoverable parents."
                  },
                  {
                    "id": "continuation-review:b131",
                    "kind": "exit",
                    "description": "N1 — full Nora contact",
                    "targetSceneId": "continuation-review:nora"
                  }
                ]
              },
              {
                "id": "return-quietwish",
                "condition": "Nearest PC can overhear Gaelen while attention is on Jasper — once",
                "blocks": [
                  {
                    "id": "bleeding-return:b48",
                    "kind": "spoken",
                    "speaker": "GAELEN",
                    "line": "I want it to be perfect. Please... let it be perfect."
                  },
                  {
                    "id": "bleeding-return:b49",
                    "kind": "gmNote",
                    "text": "Said to himself over the work. Neither a plea to the PC nor a mask cracking. Give the table the line and let them interpret."
                  }
                ]
              },
              {
                "id": "return-gear-earned",
                "condition": "GEAR: intact reading + released reading + actual sample all recorded",
                "blocks": [
                  {
                    "id": "bleeding-return:b50",
                    "kind": "spoken",
                    "speaker": "GEAR",
                    "line": "The comparison is complete. I can reproduce the harmonic sequence."
                  },
                  {
                    "id": "bleeding-return:b51",
                    "kind": "gmNote",
                    "text": "Deliver the earned future-procedure payoff when they can hear him. The Dwemer disappearance is not solved."
                  },
                  {
                    "id": "bleeding-return:b52",
                    "kind": "exit",
                    "description": "Show the earned reward and costs",
                    "targetSceneId": "bleeding-return:gear-reward"
                  }
                ]
              },
              {
                "id": "return-jasper-death",
                "condition": "Jasper reaches0HP",
                "blocks": [
                  {
                    "id": "bleeding-return:b53",
                    "kind": "gmNote",
                    "text": "First time: Avoid Death→5HP, conscious; mark spent. Second time: give his player last words, then read."
                  },
                  {
                    "id": "bleeding-return:b54",
                    "kind": "readAloud",
                    "paragraphs": [
                      "The fire in the hole in his chest gutters and goes out. He is still warm when he falls."
                    ]
                  },
                  {
                    "id": "bleeding-return:b55",
                    "kind": "gmNote",
                    "text": "Actual death only, not surrender, Ash Shell, or a voluntary stop. Resolve remaining effects separately."
                  }
                ]
              },
              {
                "id": "return-saijah-zero",
                "condition": "Saijah reaches0HP — conditional Hircine pressure",
                "blocks": [
                  {
                    "id": "bleeding-return:b56",
                    "kind": "exit",
                    "description": "Open the0HP offer, not the doorway replay",
                    "targetSceneId": "bleeding-return:hircine"
                  }
                ]
              },
              {
                "id": "return-varon-visible",
                "condition": "First available Gaelen opening: Varon asks for actual help; Saijah/Alfonso can act",
                "blocks": [
                  {
                    "id": "varon-free-form:b58",
                    "kind": "gmNote",
                    "text": "Do not postpone behind generic speeches or a lore-question gate. Use the full V1 exchange. No automatic Dawn recruitment."
                  },
                  {
                    "id": "varon-free-form:b59",
                    "kind": "exit",
                    "description": "Varon: unconditional cure and control",
                    "targetSceneId": "varon-free-form:cure"
                  }
                ]
              },
              {
                "id": "return-identity",
                "condition": "A PC raises memory/personhood, or Mila hears the offer while beside a PC",
                "blocks": [
                  {
                    "id": "bleeding-return:b202",
                    "kind": "gmNote",
                    "text": "If a player already raised the objection, use their words and let Gaelen answer; skip Mila’s prompt. Otherwise direct her question to the PC beside her, not to another NPC."
                  },
                  {
                    "id": "bleeding-return:b203",
                    "kind": "spoken",
                    "speaker": "MILA",
                    "line": "Do we remember?"
                  },
                  {
                    "id": "bleeding-return:b204",
                    "kind": "stop",
                    "text": "Give the player the answer. Gaelen cannot guarantee memories or separate selves survive. If asked, he admits that limit. He may still proceed. The objection is valid without discovering a lie or winning an instant conversion."
                  }
                ]
              }
            ],
            "enemies": []
          }
        },
        {
          "id": "bleeding-return:b212",
          "kind": "card",
          "title": "Jasper — complete spell, Tempo, and defense reference",
          "items": [
            "PICKUP: Chapter 32 supersedes the old second-turn boundary. Enter Jasper’s actual HP/FP, potions, spent powers and defense duration. Daedra Flesh was identified during play; a later “Dragonhead” transcription does not verify Dragonhide. Two FP potions and four HP potions were earlier stock, not confirmed remaining stock. Burning Heart still prevents external HP healing.",
            "Might4 / Agility6 / Magic19 / Guile12. Hollow Heart: each enemy starting a turn within15ft loses2FP; Jasper gains those FP without a cap. No invented FP gain for creatures that have no FP left.",
            "Start of Jasper turn, choose ONCE: 1x = 1Major+1Minor free; 2x = 2Majors+2Minors,10 irreducible HP; 3x = 3+3,20HP, Hard(-4) all rolls; 4x = 4+4,30HP, Very Hard(-6) all rolls and lose next Major. Following a4x turn he is capped at2x. Pay HP first, may not reduce him to0. Reactions/Bonus/Free never multiply.",
            "Incinerate: Major,7FP,13fire to one target + Burning3 at start of next3 turns. Lightning Bolt: Major,1FP,3shock +4FP drain. Fireball: Major,4FP,10primary /5 to others within20ft, Burning1 for3turns. Add Necromage+2 harmful damage only against undead.",
            "Fire Storm: Major+Minor,16FP; centered on JASPER, excludes caster;31fire within30ft, half to50ft, Burning2 for2rounds. Tonight’s explicit rounding ruling: outer band15 before target modifiers. Last session’s remote center, exempt Mila/anchors, and double-target Incinerate remain completed exceptions, not free universal targeting rights.",
            "Ash Shell: Major4FP, target resists Might with Disadvantage from Stability; failure encased2rounds, unable to act and immune to damage. Ash Rune: Major10FP to nearby surface; next enemy approach triggers same shell/resistance. Paralyze: Major10FP, Might resistance with Disadvantage; failure loses next turn.",
            "Bound Needle Swarm: played volley = four individual Magic rolls; each hit 8 fire, sum per victim then apply DR once. Three lodged needles allowed a ten-foot yank. The complete approved ladder is in B and repeated on this page. Disclose it to players before use.",
            "Two separate absorptions: Atronach Stone automatic once/combat; Master Alteration once/encounter requires Magic success, refunds BASE FP. Mark separately. Unmaking adds: original caster loses access to that spell this encounter, takes fire equal to its FP cost, and is Staggered (lose next Major); Jasper gains one zero-FP cast. Tonight’s action ruling: that stolen spell uses its normal action slot; “free” is FP, not a new Bonus action. A successful Unmaking allows a Bonus needle attack at its caster.",
            "Daedra Flesh: Major25FP, replaces Ebonyflesh, not another layer. Dragonhide: Major25FP, +10DR for3rounds, would reach60physical/61spell. Verify actual cast/duration; the late transcript does not establish this spell. Stability: Disadvantage on resistance against his Alteration. Magic Resistance+1spellDR is permanent, even when flesh ends.",
            "Ancestor’s Wrath (players guide:65): once/adventure, lasts3 rounds. Each enemy hitting Jasper in melee takes1 fire and catches fire for2 more damage at the start of its next turn. No FP cost specified. Activation uses the app’s racial Bonus category; do not substitute a proximity aura. Avoid Death: first0HP→5HP conscious, once/adventure, noFP. Second0HP: his player’s last words, then death. No added villain actions, phase bars, or Legendary multiplier.",
            "Guest player chooses Jasper’s words, targets, and decisions. His intended objective is lethal; protect the anchors when disruption is imminent, protect Gaelen if directly threatened, otherwise hunt a decisive target. Gaelen never orders an attack. Array shutdown does not automatically kill Jasper."
          ]
        },
        {
          "id": "bleeding-return:b213",
          "kind": "card",
          "title": "Dawn keepers — complete attacks and interception",
          "items": [
            "TONIGHT’S COMPLETED PREP, not recovered names/builds: four station keepers (six presences total with Gaelen/Jasper). Preserve actual map pieces if the GM placed a different number. Might18 / Agility16 / Magic14 / Guile8; HP160 each, DR16, FP0. MasterTL1 row is already scaled: do not multiply again.",
            "Each normally has1Major+1Minor, modified by chosen mountain Tempo while graft intact. They use their Major maintaining their actual station; this does not heal anchors, increase theirDR, or add a secret countdown. Minor moves/repositions. A keeper forced off station can fight but cannot also maintain it.",
            "Ritual tool: Major, reach5ft, own Might roll,33physical before targetDR. No spells, infiniteFP, automatic grapples, AoE, or free parries have been added. They use it against someone physically reaching the station or attacking them, not roam hunting children. Jasper is the mobile lethal threat.",
            "Interpose (tonight’s explicit implementation): once between own turns, Bonus, keeper must already be within5ft of the anchor and physically between the attack and its target. Take that ONE hit instead, using ownDR. No teleportation or compulsory interception of a tone/AoE/attack that does not cross the keeper. A party can move, draw them out, control them, or choose another anchor.",
            "A station keeper incapacitated, shelled, forced away, or choosing to stop cannot interpose. Display the vacated station. Their choice can change through play; no “mindless” immunity to ordinary influence. Spoken assurance alone does not switch their allegiance.",
            "Their tide graft can be targeted Very Hard(-6) or by a Sunder aimed at it. On destruction the bearer rolls the current weather normally. Once the working collapses, the special station obligation ends; ask for surrender/withdrawal, resolve actual hostility, and do not auto-kill survivors."
          ]
        },
        {
          "id": "bleeding-return:b58",
          "kind": "card",
          "title": "Tempo at this point of use",
          "items": [
            "Roll d20 at the START of EACH character’s turn, against the current weather zone. This die sets actions, not success. Do not roll once for the whole round. Jasper uses his purchased personal Tempo instead.",
            "Frozen: 0 actions. Dragging: Major OR Minor. In Step: 1 Major + 1 Minor. Quickened: normal +1 Minor. Unmoored: one full extra turn immediately after this one. Resolve the extra turn without recursively rolling another Tempo die (tonight’s explicit anti-loop ruling). Bonus/Free/Reactions do not multiply.",
            "Zone 3: 1–4 Frozen; 5–8 Dragging; 9–12 In Step; 13–17 Quickened; 18–20 Unmoored. Hidden alarm approximately 6 minutes.",
            "Zone 2 reference (retain actual pickup zone until shared zero): Zone 2: 1–3 Frozen; 4–7 Dragging; 8–13 In Step; 14–18 Quickened; 19–20 Unmoored. Alarm approximately 10 minutes.",
            "Zone 1 reference: 1–2 Frozen; 3–5 Dragging; 6–15 In Step; 16–19 Quickened; 20 Unmoored. Alarm approximately 15 minutes. Shared zero ends weather at shared zero, not after an individual anchor count.",
            "At Zone 3, natural 1 or 20 also rolls d20 horror: 1–4 this turn’s attack/spell resolves at the start of your next turn; 5–8 damage already landed last round (if target already acted since, stagger it now instead); 9–12 echo-step 15 feet toward your position last round; 13–16 act twice now, lose next turn; 17–20 reroll initiative at this turn’s end. Mark delayed actions/turn loss visibly. Do not retroactively erase a completed action.",
            "The alarm changes WEATHER, not initiative or everyone’s actions immediately. Describe a new visible temporal effect, reset at the current zone’s interval, and keep start-of-turn rolls. Pause the alarm during rules lookup, recap, breaks, and real-world confusion.",
            "Tide-shard bearers choose their weather result. Called shot Very Hard (-6), or a Sunder specifically targeting the graft, can break it; death also breaks it. Then that bearer rolls normally. Jasper’s bespoke paid Tempo is specified on his card; do not silently replace it with a free generic cheat.",
            "Aging remains part of the mountain: Zone 1 Frozen/Dragging hours, In Step about a day, Quickened several days, Unmoored weeks; Zone 2 doubles and Zone 3 quadruples. Keep the already-played table’s aging scale if it differs. Alfonso accrues rust, not biological aging. Do not explain Bjorn’s exception or reset Mila to a child."
          ]
        },
        {
          "id": "bleeding-return:b59",
          "kind": "card",
          "title": "Net damage, counter-tone, and common actions",
          "items": [
            "Needle exception: sum successful needles per victim within one volley, then apply that victim’s DR once. Do not subtract armor separately from each point.",
            "Subtract the target’s DR from EACH ordinary hit. Add flat bonuses first; combine ×2 + ×2 as ×3, never ×4. Natural1 critical; below own TN succeeds; equal TN succeeds with complication; above fails; natural20 catastrophe.",
            "Orion’s counter-note: Major, Hard Magic(-4), 100 damage to one anchor ignoring DR. Tonight’s explicit range completion:60ft, line of sight. Failure spends the action; equality retains success with an actual complication.",
            "Movement, drawing a weapon, drinking a potion: Minor. Alfonso’s reform: Minor. Bracing and perks use the actual character sheet. No free healing or long rest during the pause. Suggesting a plan does not perform it.",
            "Invisibility:3 rounds or until attacking, casting, or interacting with an object. Unseen movement still leaves noise and tracks. It does not automatically grant Hidden or a hidden critical. Use the character’s actual Sneak result, awareness, and perks.",
            "Keep PC/NPC actions distinct. Pause weather for rules lookup or confused state, not actual voluntary time passing."
          ]
        },
        {
          "id": "bleeding-return:b60",
          "kind": "card",
          "title": "If everyone stops opposing the working",
          "items": [
            "Weather alarms do not complete the ritual. During active opposition, the fight decides. If all opposition truly stops, advance the existing physical beats: sap at base → halfway → tops and lock. Do not replay entry.",
            "Tonight’s explicit clock completion: each unopposed round advances one beat. Before the last beat, show sap near the tops and a held note, then ask for actions. Actual help advances work; paused clarification does not. Renewed interference resumes initiative and interrupts unopposed progress.",
            "At the lock, run the completion ending. No announcements of GM clocks or unseen refugees. The warning is physical, not a surprise penalty for roleplaying.",
            "A Major spent treating Varon or maintaining Nora’s contact is unavailable for advancing the working. Track real action expenditure; a patient scene is not free parallel ritual progress."
          ]
        },
        {
          "id": "bleeding-return:b61",
          "kind": "exit",
          "description": "Respond to a player’s argument",
          "targetSceneId": "bleeding-return:director"
        },
        {
          "id": "bleeding-return:b62",
          "kind": "exit",
          "description": "Choose the actual outcome",
          "targetSceneId": "bleeding-return:endings"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "return-session"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-return:hircine",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "14 — Only if Saijah reaches zero",
      "subtitle": "The later 0HP offer from the existing runsheet. Private voice; no automatic transformation.",
      "kind": "scene",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-return:b63",
          "kind": "gmNote",
          "text": "The doorway offer was already refused. This later trigger comes from the September28 runsheet’s cm-hircine section. Read privately to Saijah’s player only at0HP. Normal rescue opportunities remain; talking does not consume an ally’s chance to heal her."
        },
        {
          "id": "bleeding-return:b64",
          "kind": "readAloud",
          "paragraphs": [
            "The noise in your skull stops. A voice you know speaks in your head."
          ]
        },
        {
          "id": "bleeding-return:b65",
          "kind": "spoken",
          "speaker": "HIRCINE",
          "line": "Little sentinel. See how quiet it gets? I can make it stay like this."
        },
        {
          "id": "bleeding-return:b66",
          "kind": "gmNote",
          "text": "Price: the Hawk Talon. Let her ask, refuse, or accept. No forced yes or automatic Ylva conversion. If she asks the terms, give the actual offer below before resolving consent. No promise of resurrecting Mable."
        },
        {
          "id": "bleeding-return:b74",
          "kind": "choices",
          "prompt": "Saijah’s actual choice",
          "options": [
            {
              "id": "bleeding-return:b72",
              "label": "Refuses",
              "blocks": [
                {
                  "id": "bleeding-return:b67",
                  "kind": "gmNote",
                  "text": "He withdraws. She remains at0 under the normal rules; allies may still heal her. Kynareth’s altar remains available. No extra damage for refusal."
                },
                {
                  "id": "bleeding-return:b68",
                  "kind": "exit",
                  "description": "Continue live initiative",
                  "targetSceneId": "bleeding-return:combat"
                }
              ]
            },
            {
              "id": "bleeding-return:b73",
              "label": "Accepts the Talon trade",
              "blocks": [
                {
                  "id": "bleeding-return:b69",
                  "kind": "gmNote",
                  "text": "Record consent. Migraine silenced, including the Kynareth channel. Skooma no longer worsens addiction. Permanent+2 Might and razor beast claws. Talon becomes a hunting trophy: once/encounter Mark Quarry grants her and allies+2 damage against the marked target. Later Ylva blood-awakening is NOT played now. Kynareth altar branch closes."
                },
                {
                  "id": "bleeding-return:b70",
                  "kind": "gmNote",
                  "text": "Tonight’s explicit completion of previously unfilled numbers: rises at1HP; claws base4 slashing before legal bonuses; marking uses Minor,60ft line of sight. These are new preparation, not recovered canon. No full heal or automatic Alpha form."
                },
                {
                  "id": "bleeding-return:b71",
                  "kind": "exit",
                  "description": "Resume with her actual new state",
                  "targetSceneId": "bleeding-return:combat"
                }
              ]
            }
          ]
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "return-session"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-return:endings",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "15 — What ending did they actually reach?",
      "subtitle": "Choose the physical result, not the answer the prep hoped for.",
      "kind": "endings",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-return:b102",
          "kind": "choices",
          "prompt": "Actual outcome",
          "options": [
            {
              "id": "bleeding-return:b96",
              "label": "Shared pool reaches zero — array shutdown",
              "blocks": [
                {
                  "id": "bleeding-return:b78",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The final shard breaks. The last red channel dims, and the black sap draws back into the fissure beneath it."
                  ]
                },
                {
                  "id": "continuation-review:b46",
                  "kind": "gmNote",
                  "text": "The linked array is neutralized; end its weather. The wider Eldergleam corruption remains. Resolve surviving defenders and real player actions. If Gaelen is alive and present, use the existing early-phase description below as an attempt, permit a real counter, and mark escape only if it succeeds. If dead/absent/already escaped, omit it. No automatic Jasper death."
                },
                {
                  "id": "continuation-review:b47",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Gaelen releases the shard. His arm shifts a fraction ahead of his body. He steps across the red channel, and his outline draws out behind him."
                  ]
                },
                {
                  "id": "continuation-review:b48",
                  "kind": "exit",
                  "description": "Resolve surviving actors, then aftermath",
                  "targetSceneId": "bleeding-return:aftermath"
                }
              ],
              "planned": true,
              "source": "GM shared-pool ruling; tonight’s full linked-array shutdown conversion"
            },
            {
              "id": "bleeding-return:b98",
              "label": "They corner Gaelen before disruption",
              "blocks": [
                {
                  "id": "bleeding-return:b81",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Gaelen releases the shard. His arm shifts a fraction ahead of his body. He steps across the red channel, and his outline draws out behind him."
                  ]
                },
                {
                  "id": "bleeding-return:b82",
                  "kind": "list",
                  "items": [
                    "He attempts early phase. Resolve an actual player counter before declaring escape. If he escapes, the working remains active. If they earn his death, record it. HP40; DR22/23 spells; regen5; first0 Avoid Death→5. Frost/Purifying Strike stops next regeneration; Burning doubles it. He never attacks."
                  ]
                },
                {
                  "id": "bleeding-return:b83",
                  "kind": "exit",
                  "description": "The remaining ritual still matters",
                  "targetSceneId": "bleeding-return:combat"
                }
              ],
              "planned": true,
              "source": "Existing Fire B outcomes, adapted to the recorded pickup"
            },
            {
              "id": "bleeding-return:b99",
              "label": "They negotiate or choose to help",
              "blocks": [
                {
                  "id": "bleeding-return:b84",
                  "kind": "list",
                  "items": [
                    "Ask EACH player what they physically do, then Jasper’s player how he responds. One speaker cannot consent for everyone. Gaelen must actually accept terms requiring paused work; fighters must actually accept a truce. Support a feasible new solution beyond these listed endings."
                  ]
                },
                {
                  "id": "bleeding-return:b85",
                  "kind": "list",
                  "items": [
                    "GEAR can study without joining. Varon can seek relief without becoming party property. Bjorn protects Mila. Ylva stays with Alfonso unless play changes that. Esbern remains outside. Gaelen cannot promise memory or separate selves survive. If help or standing aside lets the working finish, use warned unopposed beats."
                  ]
                },
                {
                  "id": "bleeding-return:b86",
                  "kind": "exit",
                  "description": "Return to live negotiation",
                  "targetSceneId": "bleeding-return:director"
                },
                {
                  "id": "bleeding-return:b87",
                  "kind": "exit",
                  "description": "If the warned working completes",
                  "targetSceneId": "bleeding-return:completion"
                }
              ],
              "planned": true,
              "source": "Existing Fire B outcomes, adapted to the recorded pickup"
            },
            {
              "id": "bleeding-return:b100",
              "label": "They withdraw",
              "blocks": [
                {
                  "id": "bleeding-return:b88",
                  "kind": "list",
                  "items": [
                    "Gaelen does not pursue. The Dawn protects its stations. Jasper’s player chooses his response; do not force a truce through him. Extract wounded companions using actual actions. The bronze entrance has no newly invented magical lock."
                  ]
                },
                {
                  "id": "bleeding-return:b89",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The bronze doorway opens back into the vault. Behind you, the anchors hold their note. Red light runs through the channels toward the root."
                  ]
                },
                {
                  "id": "bleeding-return:b90",
                  "kind": "list",
                  "items": [
                    "Leaving does not destroy the working. With nobody opposing it, the warned sequence completes. Preserve actual survivors, GEAR’s earned data, and Mable’s burial obligation. No FireB completion award."
                  ]
                },
                {
                  "id": "bleeding-return:b91",
                  "kind": "exit",
                  "description": "Consequences if it completes",
                  "targetSceneId": "bleeding-return:completion"
                }
              ],
              "planned": true,
              "source": "Existing Fire B outcomes, adapted to the recorded pickup"
            },
            {
              "id": "bleeding-return:b101",
              "label": "Some or all PCs fall",
              "blocks": [
                {
                  "id": "bleeding-return:b92",
                  "kind": "readAloud",
                  "paragraphs": [
                    "You are down. From where you are lying, this is what you can see."
                  ]
                },
                {
                  "id": "bleeding-return:b93",
                  "kind": "list",
                  "items": [
                    "Describe ACTUAL standing actors and locations. Esbern is not suddenly inside. Allies can rescue, fight, or withdraw. Downed PCs do not mean an instant TPK. Capable opposition prevents automatic ritual completion. If all PCs truly die, continue the campaign with new Lanterns and real consequences, not an automatic rescue."
                  ]
                },
                {
                  "id": "bleeding-return:b94",
                  "kind": "exit",
                  "description": "If actual opposition ends and ritual completes",
                  "targetSceneId": "bleeding-return:completion"
                },
                {
                  "id": "bleeding-return:b95",
                  "kind": "exit",
                  "description": "If survivors keep fighting",
                  "targetSceneId": "bleeding-return:combat"
                }
              ],
              "planned": true,
              "source": "Existing Fire B outcomes, adapted to the recorded pickup"
            }
          ],
          "variant": "endings",
          "role": "endings"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "return-session"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-return:completion",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "16 — If the working completes",
      "subtitle": "Failure has a physical picture and lasting consequences. Not an omniscient clock announcement.",
      "kind": "resolution",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-return:b103",
          "kind": "gmNote",
          "text": "Read only when the working finishes. If the party has left, describe what reaches their actual view/hearing instead of the inside gestures below."
        },
        {
          "id": "bleeding-return:b104",
          "kind": "readAloud",
          "paragraphs": [
            "The sap reaches the tops of the three keystones. The shards ring together, one note, held.",
            "The red light in the floor goes white. The root splits along every black crack at once. Across the chamber a Dawn member lifts a hand to her face, and the gesture happens again, and again."
          ]
        },
        {
          "id": "bleeding-return:b206",
          "kind": "gmNote",
          "text": "The following departure applies ONLY if Gaelen is alive and still physically present. If he died or phased earlier, omit it. Ritual completion never resurrects him or duplicates his escape."
        },
        {
          "id": "bleeding-return:b207",
          "kind": "readAloud",
          "paragraphs": [
            "Gaelen takes his hand off the anchor. Fire rises around him from the floor. When it drops, he is gone."
          ]
        },
        {
          "id": "bleeding-return:b105",
          "kind": "gmNote",
          "text": "Established failure: Tower corruption worsens and spreads. Greybeards are cut off or fall; Way of the Voice closes; Unmaking accelerates. Saijah’s migraine worsens unless her actual Hircine choice silenced that channel. Do not declare every Greybeard dead without playing it. No success AP or sanctuary award."
        },
        {
          "id": "bleeding-return:b106",
          "kind": "gmNote",
          "text": "Follow actual survivors. Next-session rumors/refugees and later direct consequences carry the failure. Update the Dagon clock using its campaign rules, without announcing a countdown. GEAR’s earned data persists if he leaves with them. One failed Fire does not automatically end the campaign."
        },
        {
          "id": "bleeding-return:b107",
          "kind": "exit",
          "description": "If GEAR earned the data and can report it",
          "targetSceneId": "bleeding-return:gear-reward"
        },
        {
          "id": "bleeding-return:b108",
          "kind": "exit",
          "description": "Record tonight and stop",
          "targetSceneId": "bleeding-return:close"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "return-session"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-return:aftermath",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "17 — The room after the fighting",
      "subtitle": "First care for the living, then the relic, evidence, and Greybeards.",
      "kind": "resolution",
      "type": "set-piece",
      "blocks": [
        {
          "id": "continuation-review:b49",
          "kind": "exit",
          "description": "Nora — actual contact and next research",
          "targetSceneId": "continuation-review:nora"
        },
        {
          "id": "continuation-review:b50",
          "kind": "card",
          "title": "Close the actual encounter",
          "items": [
            "Ylva, Bjorn and Mila are settled for this encounter. Retire their old recruitment prompts. Preserve their reactions and practical needs without rerolling loyalty. GEAR's pact is settled; preserve actual research and the future Razor/officiant reward only if its evidence is obtained.",
            "After the actual outcome: resolve surviving opponents, immediate injuries, Varon's actual provider/cure/retention, Nora's contact and next work, GEAR's actual evidence, and each PC's response. A conversation grants no rest. Do not automatically revive, reload potions, award research or move people. Preserve Mable's burial obligation and the conditional Saijah altar/Hircine beats. Esbern remains outside until actual play brings him in. Use the existing Greybeard/report scenes only after reaching their conditions.",
            "If everyone stops opposing the ritual, use its existing warned physical progression. Clarification, breaks and a treatment Major do not count as Gaelen also working. A truce with Gaelen does not command Jasper's player. Retreat, negotiation, actual casualties and a counter to Gaelen's escape remain valid outcomes. Never force a success/failure to land a speech."
          ]
        },
        {
          "id": "varon-free-form:b63",
          "kind": "gmNote",
          "text": "VARON UPDATE: use V2. If Gaelen cured him, pain is resolved permanently; Free Form control is developing. If party treatment succeeded, record that actual result. No automatic Dawn defection or reset to waiting."
        },
        {
          "id": "bleeding-return:b109",
          "kind": "readAloud",
          "paragraphs": [
            "The note beneath the floor fades. Black sap has drawn back from the broken anchors. The channels hold a dull red trace between the fragments."
          ]
        },
        {
          "id": "bleeding-return:b205",
          "kind": "gmNote",
          "text": "Close GEAR’s already-resolved choice and actual evidence; Varon’s actual provider, permanent cure, developing control and retention; Jasper’s fate; immediate care. Preserve earned victories and actual absences."
        },
        {
          "id": "bleeding-return:b110",
          "kind": "stop",
          "text": "Name who is standing, unconscious, captured, or dead. Let players act before speeches. Jasper’s last words belong to his player. Resolve lingering damage and actual healing; no automatic rest."
        },
        {
          "id": "bleeding-return:b130",
          "kind": "choices",
          "prompt": "Who do they go to?",
          "options": [
            {
              "id": "bleeding-return:b126",
              "label": "Nora / Orion",
              "blocks": [
                {
                  "id": "bleeding-return:b111",
                  "kind": "gmNote",
                  "text": "Use Nora’s corrected actual condition. If Orion approaches, give him the question."
                },
                {
                  "id": "bleeding-return:b112",
                  "kind": "spoken",
                  "speaker": "NORA",
                  "line": "Are you hurt? Let me see."
                },
                {
                  "id": "bleeding-return:b113",
                  "kind": "gmNote",
                  "text": "Use actual wounds and available healing. If he deflects, let her wait for his answer. No forced reconciliation or public patron exposition."
                },
                {
                  "id": "bleeding-return:b114",
                  "kind": "spoken",
                  "speaker": "NORA",
                  "line": "Can we take some of those pieces with us?"
                },
                {
                  "id": "bleeding-return:b115",
                  "kind": "gmNote",
                  "text": "Inert shards retain research value, not infinite extra actions. Ownership and sharing belong to the party."
                }
              ]
            },
            {
              "id": "bleeding-return:b127",
              "label": "Varon / Saijah / Alfonso",
              "blocks": [
                {
                  "id": "varon-free-form:b61",
                  "kind": "gmNote",
                  "text": "Resolve the actual treatment and retention, not the retired promise-to-talk-later exchange."
                },
                {
                  "id": "varon-free-form:b62",
                  "kind": "exit",
                  "description": "Varon’s actual aftermath",
                  "targetSceneId": "varon-free-form:aftermath"
                }
              ]
            },
            {
              "id": "bleeding-return:b128",
              "label": "Bjorn / Mila / Davinia",
              "blocks": [
                {
                  "id": "bleeding-return:b119",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Bjorn sets his borrowed weapon down within reach and takes Mila’s hands, turning them over to look at her fingers."
                  ]
                },
                {
                  "id": "bleeding-return:b120",
                  "kind": "spoken",
                  "speaker": "BJORN",
                  "line": "Did you burn yourself again?"
                },
                {
                  "id": "bleeding-return:b121",
                  "kind": "gmNote",
                  "text": "Aim this moment toward Davinia or the PC approaching them. Let that player answer or help. Mable’s remains still await burial. No ancestral armor is awarded from this vault."
                }
              ]
            },
            {
              "id": "bleeding-return:b129",
              "label": "Ylva / Alfonso",
              "blocks": [
                {
                  "id": "bleeding-return:b122",
                  "kind": "gmNote",
                  "text": "Only use the scattered-obsidian description if Alfonso is still scattered. Otherwise she approaches his actual body."
                },
                {
                  "id": "bleeding-return:b123",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Ylva comes to the scattered obsidian and crouches beside it."
                  ]
                },
                {
                  "id": "bleeding-return:b124",
                  "kind": "spoken",
                  "speaker": "YLVA",
                  "line": "Do you need a hand?"
                },
                {
                  "id": "bleeding-return:b125",
                  "kind": "gmNote",
                  "text": "Reform costs Minor if combat still matters. Her acceptance of Alfonso already happened; this is practical help, not another loyalty test."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-return:b131",
          "kind": "gmNote",
          "text": "Success:1AP each ONCE for the completed Fire, not per anchor or fight reset. Record actual loot, samples, and Jasper’s fate."
        },
        {
          "id": "bleeding-return:b132",
          "kind": "exit",
          "description": "Saijah still chose Kynareth: the altar",
          "targetSceneId": "bleeding-return:altar"
        },
        {
          "id": "bleeding-return:b133",
          "kind": "exit",
          "description": "GEAR completed the comparison",
          "targetSceneId": "bleeding-return:gear-reward"
        },
        {
          "id": "bleeding-return:b134",
          "kind": "exit",
          "description": "Greybeards and the road out",
          "targetSceneId": "bleeding-return:greybeards"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "return-session"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-return:altar",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "18 — Saijah: the root altar",
      "subtitle": "The later locked Fire B relic choice, after disruption and only if the Talon trade was refused.",
      "kind": "scene",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-return:b135",
          "kind": "gmNote",
          "text": "Uses later locked FireB preparation§4 and September28 endingA; the older June postponement remains historical. Kynareth communicates through sensation and environment. Wait until the fight ends; do not pause Jasper mid-swing for a cutscene."
        },
        {
          "id": "bleeding-return:b136",
          "kind": "readAloud",
          "paragraphs": [
            "Air moves across the exposed root. It carries the smell of rain through the sulfur. Moisture gathers on the stone beneath your hand. The hawk talon and feather warm against you."
          ]
        },
        {
          "id": "bleeding-return:b137",
          "kind": "readAloud",
          "paragraphs": [
            "You see stones arranged at the foot of the root. The feather rests on them. Then the image changes, and the talon lies there in its place."
          ]
        },
        {
          "id": "bleeding-return:b138",
          "kind": "gmNote",
          "text": "That is the offered image, not an action Saijah performed. Let her choose whether and which relic to dedicate. Do not explain the goddess through another NPC."
        },
        {
          "id": "bleeding-return:b147",
          "kind": "choices",
          "prompt": "Her dedication",
          "options": [
            {
              "id": "bleeding-return:b144",
              "label": "Talon — The Raptor’s Stoop",
              "blocks": [
                {
                  "id": "bleeding-return:b139",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The talon settles between the stones. An updraft lifts dust from the floor and runs beneath your arms."
                  ]
                },
                {
                  "id": "bleeding-return:b140",
                  "kind": "gmNote",
                  "text": "Spirit of the Hawk bonus movement becomes an attack when it ends on an enemy. Normal Major/Minor remain. Tonight’s explicit completion: own Agility attack, base6 physical before legal bonuses/DR, once per own turn using that movement; no extra FP beyond its usual cost. This is NOT a bonus to the next bowshot or another Bonus action. Record the ability and offered relic."
                }
              ]
            },
            {
              "id": "bleeding-return:b145",
              "label": "Feather — Kyne’s Vantage",
              "blocks": [
                {
                  "id": "bleeding-return:b141",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The feather turns in the rising air. Dust lifts from the altar and trails toward the upper stonework."
                  ]
                },
                {
                  "id": "bleeding-return:b142",
                  "kind": "gmNote",
                  "text": "Spirit of the Hawk reposition to high ground grants Advantage on the next attack. Advantage does not add more dice when already granted. Record the dedication; do not also grant Talon power."
                }
              ]
            },
            {
              "id": "bleeding-return:b146",
              "label": "She declines or keeps both",
              "blocks": [
                {
                  "id": "bleeding-return:b143",
                  "kind": "gmNote",
                  "text": "Respect it. Relics remain hers and blank. The breeze continues. She can reconsider while the site remains accessible."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-return:b148",
          "kind": "gmNote",
          "text": "Stopping this working does not heal Eldergleam. The Throat component of the pain can subside; the root-network source continues. Let Saijah make her own Tower connection later."
        },
        {
          "id": "bleeding-return:b149",
          "kind": "exit",
          "description": "Return to the company",
          "targetSceneId": "bleeding-return:greybeards"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "return-session"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-return:gear-reward",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "19 — GEAR’s earned understanding",
      "subtitle": "Only after both scans and the sample. The reward opens a route; it does not select the ending.",
      "kind": "resolution",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-return:b150",
          "kind": "gmAlert",
          "text": "GATE: intact scan + released scan + retrieved fragment. Partial data does not grant the full procedure. If something missing remains obtainable, give the party that actual opportunity."
        },
        {
          "id": "bleeding-return:b151",
          "kind": "readAloud",
          "paragraphs": [
            "GEAR turns the obsidian fragment between two metal fingers. His lenses shift to the broken surface, then back to you."
          ]
        },
        {
          "id": "bleeding-return:b152",
          "kind": "spoken",
          "speaker": "GEAR",
          "line": "This is a method for changing the shape of a soul. I can execute the harmonic procedure. The instrument must be Mehrunes’ Razor."
        },
        {
          "id": "bleeding-return:b153",
          "kind": "handout",
          "title": "The earned route — give these terms before any commitment",
          "text": "GEAR can perform the harmonic soul-carving once you obtain Mehrunes’ Razor. You still need a Lorkhan-touched site and a defining aspect of self named aloud and renounced. No extra Tonal Resonator is required for this route.\nThe carved shape can receive dragon souls and instantly learn Shouts. Permanent costs: −2 maximum HP, −2 maximum FP, −2 Persuasion TN, +2 Intimidation TN. Restoration healing deals1 irreducible damage instead of healing. The named sacrifice is truly lost.\nEvery Shout is Major,0FP, followed by Soul Dissonance on the full d20 table below. This is an available future procedure, not something performed or agreed to tonight."
        },
        {
          "id": "bleeding-return:b154",
          "kind": "stop",
          "text": "Give the discovery to the players. Ask what they want to examine or compare. GEAR does not decide they should become False Dragonborn."
        },
        {
          "id": "bleeding-return:b163",
          "kind": "choices",
          "prompt": "What they ask / decide",
          "options": [
            {
              "id": "bleeding-return:b160",
              "label": "Can it make us Dragonborn?",
              "blocks": [
                {
                  "id": "bleeding-return:b155",
                  "kind": "spoken",
                  "speaker": "GEAR",
                  "line": "It can reproduce the shape required to receive a dragon’s soul. The original soul must be cut to make that shape."
                },
                {
                  "id": "bleeding-return:b156",
                  "kind": "gmNote",
                  "text": "Practical officiant competence, not prophecy or a discovery about his own core. Explain ALL costs before consent. He has not acquired the Razor or learned its current location. This route has no extra Tonal Resonator prerequisite."
                }
              ]
            },
            {
              "id": "bleeding-return:b161",
              "label": "What does it cost?",
              "blocks": [
                {
                  "id": "bleeding-return:b157",
                  "kind": "gmNote",
                  "text": "Give the whole handout in plain GM language before anyone chooses. Permanent costs are not hidden behind a further question."
                },
                {
                  "id": "bleeding-return:b158",
                  "kind": "handout",
                  "title": "The carved soul — what choosing it means",
                  "text": "Required: Mehrunes’ Razor; a Lorkhan-touched site (Lunar Forge, Underforge, or Atronach Stone on the appropriate night); a defining aspect of self named aloud and renounced. GEAR can perform the harmonic procedure after this earned study.\nBoon: absorb slain dragon souls and instantly learn Shouts from Word Walls/the Elder Scroll. This is a forged soul, not proof of Akatosh’s selection.\nPermanent costs: −2 maximum HP; −2 maximum FP; −2 Persuasion TN; +2 Intimidation TN. Restoration healing deals1 irreducible damage INSTEAD of healing. The defining sacrifice is truly lost.\nA Shout is Major,0FP, immediately followed by the Soul Dissonance d20 backlash. The full table is below. This opens a future option; listening is not consent."
                }
              ]
            },
            {
              "id": "bleeding-return:b162",
              "label": "They want a different application / decline",
              "blocks": [
                {
                  "id": "bleeding-return:b159",
                  "kind": "gmNote",
                  "text": "Hear the proposal. GEAR can compare relevant data without solving every metaphysical problem. Record the experiment. Existing Resonator quests still provide their own capabilities. The earned route stays available if they decline it now. No compulsory sacrifice."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-return:b164",
          "kind": "card",
          "title": "Soul Dissonance — full d20, only if a future forged soul uses a Shout",
          "items": [
            "1. Perfect Harmony (The One-in-Twenty Miracle) Effect: The Shout is an automatic Critical Success in its effect (max damage/duration, affects an additional target, etc.). The perfect channeling invigorates you; you gain a temporary +2 bonus to one of your Stat Scores of your choice for the next round. This is the fleeting moment the forgery feels real.",
            "2. Resonant Power (High-Risk, High-Reward) Effect: The Shout works perfectly. The raw power resonates within you, sharpening your senses. You gain Advantage on your next roll. However, the power lingers, hungry for more. The next time you use a Shout in this combat, you must roll on this table twice and take the worse result.",
            "3. Controlled Force (The Best Normal Outcome) Effect: The Shout works exactly as intended with no negative side effects. You successfully wrestled the power into submission. (This is now a rare and lucky outcome).",
            "4. Overchannel (Power at a Price) Effect: The Shout's damage or effect is increased by 50%. However, the immense effort leaves you physically drained. You suffer a level of Exhaustion, giving you a -2 penalty to your Might Target Number until you complete a Short Rest.",
            "5. All or Nothing (A Brutal Trade-Off) Effect: The Shout works perfectly. However, the sheer focus required leaves you completely exposed. The next attack made against you before your next turn is an automatic hit.",
            "6. Physical Toll (Minor, but Accumulates) Effect: The Shout works as intended, but the physical strain is significant. Your muscles tear, and you bleed from the effort. You take 2 damage (this can be reduced by armor).",
            "7. Spiritual Bleed (The Core Cost) Effect: The Shout works as intended, but the effort carves a new hairline fracture in your soul. You take 1 irreducible damage as your own life force is vented in the effort.",
            "8. Destructive Echo (Collateral Damage) Effect: The Shout works, but the untamed energy explodes from you. All creatures within 10 feet of you (including allies, but excluding yourself) are knocked prone and take 1 irreducible damage from the concussive force.",
            "9. Draining Echo (A Taste of Mortality) Effect: The Shout works as intended. However, the backlash siphons your mortal energy. You cannot benefit from any HP or FP regeneration (from perks, spells, or abilities) until the end of your next turn.",
            "10. Unsettling Feedback (Mental Strain) Effect: The Shout works, but the Daedric taint whispers in your mind. You are shaken and unnerved, suffering Disadvantage on all Guile rolls until the end of your next turn.",
            "11. Unstable Power (A Lingering Weakness) Effect: The Shout works, but your control is slipping. Until the end of the combat, each time you take damage from an enemy, you take an additional 1 damage as the unstable power in your soul amplifies the injury.",
            "12. Arcane Backlash (Scrambled Connection) Effect: The Shout works as intended. However, the raw force scrambles your connection to conventional magic. You cannot cast spells on your next turn.",
            "13. Warped Shout (Unpredictable Results) Effect: The Shout's energy is warped. It still hits your intended target, but its effect is twisted. A Fire Breath shout might deal shock damage and drain FP; an Unrelenting Force shout might trap the target in a temporary cage of force. The GM determines the specific warped effect, which may be better or worse than the original.",
            "14. Diminished Power (A Costly Whiff) Effect: You stumble over the words of power. The Shout is released, but it is a pale imitation of its true potential. Its damage, duration, or effect is halved. The action is largely wasted.",
            "15. Agonizing Recoil (Significant Self-Harm) Effect: The Shout works, but the recoil is immense. You are thrown backwards 10 feet, knocked prone, and suffer 3 irreducible damage.",
            "16. Errant Shout (Betrayal of Intent) Effect: The Shout fails to hit your primary target. Instead, it veers off and hits the nearest ally for its full effect. If no allies are in range, it hits you instead.",
            "17. Power Siphon (Empowering the Enemy) Effect: The Shout fails completely. The energy you gathered is instead absorbed by your intended target. They heal for 4 HP and gain Advantage on their next attack roll.",
            "18. Agonizing Feedback (A Lost Turn) Effect: The Shout fails completely. The power turns inward, wracking your body with pain. You take 2 irreducible damage and are Staggered, losing your next Major Action.",
            "19. Temporary Fracture (A Gaping Wound) Effect: The Shout fails. The effort creates a significant fracture in your soul's forgery. You become Vulnerable, meaning you take double damage from all sources until the end of your next turn.",
            "20. Soul Shatter (Catastrophic Failure) Effect: The forgery cracks catastrophically. The Shout fails, and a wave of pure despair erupts from you. You take 3 irreducible damage, and are Paralyzed, losing your next turn completely as you struggle to hold your very essence together."
          ]
        },
        {
          "id": "bleeding-return:b165",
          "kind": "gmNote",
          "text": "Gaelen’s current character document specifies real care on a replaced non-mortal substrate. Do not portray him as emotionless from older ritual language. This reward grants no authority to carve an unwilling person."
        },
        {
          "id": "bleeding-return:b166",
          "kind": "exit",
          "description": "The sanctuary offer and road out",
          "targetSceneId": "bleeding-return:greybeards"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "return-session"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-return:greybeards",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "20 — The mountain and the company",
      "subtitle": "Run only after successful disruption. The inner stair preserves the vault secret.",
      "kind": "resolution",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-return:b167",
          "kind": "readAloud",
          "paragraphs": [
            "The masters come down the inner stair when the shaking stops. They hold the wall as they descend. Arngeir stands beside the wounded root, where the black lines have withered to scars in the stone."
          ]
        },
        {
          "id": "bleeding-return:b168",
          "kind": "spoken",
          "speaker": "ARNGEIR",
          "line": "Staunched. A cut finger, bound. The body of the thing that attacked this mountain is still out there, and still working."
        },
        {
          "id": "bleeding-return:b169",
          "kind": "readAloud",
          "paragraphs": [
            "He bows to the company."
          ]
        },
        {
          "id": "bleeding-return:b170",
          "kind": "spoken",
          "speaker": "ARNGEIR",
          "line": "The Way of the Voice is open to you. It is a small thing to offer the people who held up the sky. It is what we have."
        },
        {
          "id": "bleeding-return:b181",
          "kind": "choices",
          "prompt": "Their response",
          "options": [
            {
              "id": "bleeding-return:b177",
              "label": "Accept / ask what that means",
              "blocks": [
                {
                  "id": "bleeding-return:b171",
                  "kind": "gmNote",
                  "text": "High Hrothgar offers sanctuary and scholarship. The masters can identify known Word Wall locations; they do not instantly grant Shouts, power, Dragonborn recognition, or special sight. No roll gates the offer."
                },
                {
                  "id": "bleeding-return:b172",
                  "kind": "spoken",
                  "speaker": "ARNGEIR",
                  "line": "You may rest here. Bring us the words you find. We will study them with you."
                }
              ]
            },
            {
              "id": "bleeding-return:b178",
              "label": "Challenge their earlier refusal to help",
              "blocks": [
                {
                  "id": "bleeding-return:b173",
                  "kind": "gmNote",
                  "text": "Let the PC speak. Arngeir can hear anger without erasing the earlier doctrine or becoming a travelling warrior."
                },
                {
                  "id": "bleeding-return:b174",
                  "kind": "spoken",
                  "speaker": "ARNGEIR",
                  "line": "I heard what you asked of us. I will hear it again."
                }
              ]
            },
            {
              "id": "bleeding-return:b179",
              "label": "Tell them about the vault",
              "blocks": [
                {
                  "id": "bleeding-return:b175",
                  "kind": "gmNote",
                  "text": "This is the party’s disclosure. The masters used the INNER STAIR, not the secret vault. Its location remains secret unless players reveal it. Esbern’s notes contain only what he actually recorded."
                }
              ]
            },
            {
              "id": "bleeding-return:b180",
              "label": "They decline and leave",
              "blocks": [
                {
                  "id": "bleeding-return:b176",
                  "kind": "gmNote",
                  "text": "The offer stands. Let them collect companions, remains, cart, evidence, and choose a destination. No insult penalty or compulsory lecture."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-return:b182",
          "kind": "card",
          "title": "What they actually leave with",
          "items": [
            "One AP each for completing FireB, once. Sanctuary and scholarship offered. Actual collected inert shards/samples. No automatic Grimoire, graft-ring,1400gold, Razor, or ancestral armor.",
            "GEAR knowledge only if earned; relic power only if dedicated; Hircine trade only if chosen; Jasper death only if it occurred. Preserve actual defectors, captives, and survivors.",
            "Mable’s burial remains owed. Bjorn’s old armor is at home in Windstad/Morthal, not this vault. Decide with the party how they keep the promise.",
            "The Throat is staunched; Eldergleam continues. Do not undo all temporal aging or declare the province healed. Varon’s actual cure and chosen future are recorded in V1/V2; do not reset his pain after treatment. Valerius’s Ring hears what Orion hears; record actual disclosures, not private events outside earshot."
          ]
        },
        {
          "id": "bleeding-return:b183",
          "kind": "exit",
          "description": "Close tonight on their next choice",
          "targetSceneId": "bleeding-return:close"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "return-session"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-return:close",
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "title": "21 — The next road is theirs",
      "subtitle": "Record tonight’s choices; restore the wider story without a compulsory new adventure.",
      "kind": "resolution",
      "type": "set-piece",
      "blocks": [
        {
          "id": "continuation-review:b134",
          "kind": "gmNote",
          "text": "Record actual contact, working received, Augur contact, Varon cure/retention, survivors, pool result and escape. No prepared scene becomes played canon automatically."
        },
        {
          "id": "continuation-review:b51",
          "kind": "gmNote",
          "text": "Record the chosen A/B/C rules and actual outcomes. Future plans remain prep. Nora’s parents/contact/spells and Varon’s cure are not entered as canon merely because this module contains them."
        },
        {
          "id": "bleeding-return:b184",
          "kind": "gmNote",
          "text": "Esbern rejoins from his actual watch when they reach him. Use this at the bronze doors/vault, not as a teleport into the fight. On failure, stage the actual exit instead."
        },
        {
          "id": "bleeding-return:b185",
          "kind": "readAloud",
          "paragraphs": [
            "Esbern stands beside his notes at the bronze doors. He looks past you toward the undercroft, then counts the people coming back."
          ]
        },
        {
          "id": "bleeding-return:b186",
          "kind": "spoken",
          "speaker": "ESBERN",
          "line": "What happened in there?"
        },
        {
          "id": "bleeding-return:b187",
          "kind": "stop",
          "text": "Let players report it in their words. Give Jasper’s player and any fallen PCs room before pushing another hook."
        },
        {
          "id": "bleeding-return:b188",
          "kind": "spoken",
          "speaker": "ESBERN",
          "line": "I still need the Dragonstone. Without that map, I’m guessing at graves."
        },
        {
          "id": "bleeding-return:b189",
          "kind": "gmNote",
          "text": "This is a request, not an automatic Bleak Falls departure. Burial, rest, GEAR’s Razor route, Varon’s care, and Eldergleam can all be priorities. Let survivors choose what they promise one another."
        },
        {
          "id": "bleeding-return:b190",
          "kind": "card",
          "title": "GM consequences carried forward — not player omniscience",
          "items": [
            "FireA: Krusp and Danica handle Windhelm. Plague attrition scars her lungs; the later dragon maiming is a separate event. Deliver actual reports later, not as Esbern’s instant news.",
            "FireC: Dragonstone remains unrecovered; Antoine rebuilds unobserved; Strain2.0 pressure continues. A month between real sessions does not itself advance fictional weeks.",
            "If Gaelen escaped, Eldergleam remains his work and the Lanterns interest him. If actually killed, record that instead; do not reuse a dead NPC. No automatic revenge attack.",
            "Outstanding: Dirge reckoning, the Ring’s information, Mable’s burial, companion choices. GEAR’s study does not complete the Arkngthamz or Resonator quests."
          ]
        },
        {
          "id": "bleeding-return:b208",
          "kind": "card",
          "title": "The larger story — carry the established seeds, do not cash them early",
          "items": [
            "TONIGHT CLOSES FIRE B: the Throat’s working is disrupted or its completion has consequences. This is not the end of the Dagon threat or the campaign. Saving the mountain is a real local victory even if Gaelen escapes.",
            "SAIJAH / ELDERGLEAM: preserve the evidence she encountered: gildergreen corruption, the Throat, the repeated word TOWER and pain from separate sources. The planned connection belongs to her player on the road out, days later. If she makes it now, hear her; never require a predetermined realization or deliver it through an NPC.",
            "DANICA / THE HEART: the real Eldergleam’s location belongs to the chosen sisters. Reconciliation with Danica is the established Kynareth cure route; one sister is in Whiterun, another visiting Solitude. These are GM knowledge until learned. No named map pin or automatic disclosure from Esbern.",
            "OPEN INTERVENTIONS: gildergreen nodes remain saveable. The Solitude node is the planned strong first opportunity; prepare the actual road encounter when the party chooses its road. Hircine’s Alpha/cull alternative remains later, including Ylva’s long-fuse part. Tonight’s Talon choice does not play that reckoning early.",
            "THE CAMPAIGN FORK: GEAR’s earned officiant competence opens the existing False Dragonborn route; Razor, site, sacrifice and costs remain. Bjorn’s unexplained changes continue to support the other path without confirming him here. Neither route is selected tonight by prep.",
            "STRATEGIC THREAD: Esbern still needs the Dragonstone. Bleak Falls leads back toward Alduin’s Wall / Sky Haven and the campaign’s dragon investigation. Burial, rest, companion care and other obligations are real competing priorities; his request does not pick the next adventure.",
            "REWARD PRIORITY: the broad gate outline mentions a Word of Power. The detailed module Scene23 and current runsheet specify sanctuary, scholarship and Word Wall locations instead of an instant Shout. Use that specific reward here; do not invent a new Word or a Dragonborn recognition ceremony."
          ]
        },
        {
          "id": "bleeding-return:b191",
          "kind": "stop",
          "text": "Ask each player for a final action or next-session intention. Record actual HP/FP/conditions; anchor states; Jasper/Gaelen fate; GEAR’s three evidence fields; Varon’s decision; Saijah’s trade/dedication; survivors/dead; loot/AP; destination. Use the app’s existing save/export. Planned follow-up is not played canon."
        },
        {
          "id": "bleeding-return:b192",
          "kind": "exit",
          "description": "End tonight after final actions and saving the actual result."
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "return-session"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-return:recap-1",
      "title": "01 — Returning to the mountain",
      "type": "set-piece",
      "kind": "scene",
      "blocks": [
        {
          "id": "continuation-review:b52",
          "kind": "gmAlert",
          "text": "HISTORICAL RECAP: approved recap through the earlier pickup. Chapter 32 follows it. Do not replay GEAR’s choice or use its prior combat resources as current."
        },
        {
          "id": "9b197c5b-763b-4e76-a1fa-ed8ab545684b",
          "kind": "readAloud",
          "paragraphs": [
            "All right. It’s been over a month. We’re going to walk back through how you got here before we start taking turns again. Ask questions as we go.",
            "You’re underneath High Hrothgar, fighting Jasper Avalon while Gaelen continues the ritual. To get back to that room, we’re going to start with the journey out of Riften."
          ]
        },
        {
          "id": "fa905d37-16ba-4b96-9be1-812186c8bf2b",
          "kind": "gmNote",
          "text": "Read the blue blocks. Section breaks are places to look up and allow contributions; continue without asking the players to remember anything. Nothing advances during re-establishment. Clarifications do not cost turns, FP, or ritual time."
        }
      ],
      "enemies": [],
      "exits": [
        {
          "id": "bleeding-return:b1",
          "description": "Continue the recap",
          "targetSceneId": "bleeding-return:recap-2"
        }
      ],
      "tags": [],
      "schemaVersion": 2,
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "subtitle": "Approved spoken re-establishment. Approximately twelve minutes across sections 01–09, with room for questions. Play remains paused throughout."
    },
    {
      "id": "bleeding-return:recap-2",
      "title": "02 — The road to Ivarstead",
      "type": "set-piece",
      "kind": "scene",
      "blocks": [
        {
          "id": "cbb07239-2f0f-42d3-a9e7-cd0f15eb2d1a",
          "kind": "readAloud",
          "paragraphs": [
            "You left Riften with Esbern, Mila, and the company. Klimmek had brought word of the mountain: black sap bleeding from the stones along the pilgrimage route, strange figures on the Steps, and something happening to time itself.",
            "Esbern spread his map out on the cart and compared what he knew with what you had encountered. The dragons and the corruption were separate threats. He wanted the Dragonstone from Bleak Falls Barrow so he could locate the dragon graves. You were going to Ivarstead first.",
            "On the road, you stopped with Ahkari’s caravan.",
            "There was saffron-and-lavender tea. You traded, bought equipment, and sat around the fire while Ahkari told the children a story about Thornheart Grove. Partway through, she learned the Lanterns were sitting in front of her. Ismara made ice figures to cast the story’s shadows against the tents.",
            "The children acted it out afterward. Mila joined them and chose to play Saijah, riding the little ice wolf Ismara made for her.",
            "That was also where Orion and Nora got together, and where Saijah and Varon spoke about being able to depend on him. Saijah tried skooma at the caravan and bought more before you left.",
            "Then you reached Ivarstead."
          ]
        },
        {
          "id": "7855d520-90d0-4e95-9243-7c81c54a5ab4",
          "kind": "gmNote",
          "text": "Source: The Narrative/chapter 25.txt, the map briefing, caravan story, camp conversations, and skooma sections. Klimmek’s hook is recorded in choice gate 3/gate 3, Fire B. Do not add private camp conversations to the shared recap."
        }
      ],
      "enemies": [],
      "exits": [
        {
          "id": "bleeding-return:b2",
          "description": "Continue the recap",
          "targetSceneId": "bleeding-return:recap-3"
        }
      ],
      "tags": [],
      "schemaVersion": 2,
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "subtitle": "Riften, Esbern’s map, and the caravan evening before the climb."
    },
    {
      "id": "bleeding-return:recap-3",
      "title": "03 — What was happening to the town",
      "type": "set-piece",
      "kind": "scene",
      "blocks": [
        {
          "id": "d0da00f6-5ac1-4c1d-af76-55d5577010ca",
          "kind": "readAloud",
          "paragraphs": [
            "You crossed the bridge into a town with doors hanging open and houses abandoned halfway through ordinary life.",
            "A meal was still laid out on a table. A door bar had snapped. Drag marks crossed the floor. In another house, a child’s shutters had been torn away. At the miller’s house, a wooden toy lay unfinished among its shavings.",
            "You found the journal counting the town’s households.",
            "It began with nineteen households and sixty-one people. As the entries continued, people disappeared, left, or tried to get help. Someone else took over writing when the first writer failed to return. The last entry counted three households and ten residents.",
            "A woman at the stable tried to wave you inside. She saw something approaching behind you and shut the door.",
            "Five creatures appeared in the street. They had beaked faces, horns, and three-clawed hands. Fire did little to them. You fought them with ice and lightning, and as they died, their bodies changed through other shapes—including human ones—before coming apart.",
            "Inside the inn, the survivors had barred the windows and crowded together around the fire. Wilhelm told you about the escort that had tried to reach Riften. Four people came back. Temba hadn’t.",
            "You investigated the wreck outside town and found more evidence of what had happened.",
            "Wilhelm gave you Klimmek’s supply pack. He wanted you to reach the Greybeards and ask them to come down. He was staying with the people in the inn.",
            "You crossed the bridge again and began climbing."
          ]
        },
        {
          "id": "6f7206c8-8a2b-406b-8535-8418dac65547",
          "kind": "gmNote",
          "text": "Source: The Narrative/chapter 26.txt, Parts I–III and V. Keep Temba’s absence distinct from a confirmed death. Do not disclose Alfonso’s concealed infection of the old woman."
        }
      ],
      "enemies": [],
      "exits": [
        {
          "id": "bleeding-return:b3",
          "description": "Continue the recap",
          "targetSceneId": "bleeding-return:recap-4"
        }
      ],
      "tags": [],
      "schemaVersion": 2,
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "subtitle": "The abandoned houses, transformed attackers, and survivors waiting for help."
    },
    {
      "id": "bleeding-return:recap-4",
      "title": "04 — The Steps",
      "type": "set-piece",
      "kind": "scene",
      "blocks": [
        {
          "id": "b4c5c904-60cf-48ba-b6e7-409afd2440c9",
          "kind": "readAloud",
          "paragraphs": [
            "The mountain’s distortion became something you could watch happening.",
            "Snow fell upward. Mila grew as you travelled. People aged at different rates. The horses changed too. Mable became grey and started favoring a leg.",
            "Ismara noticed Mila and Balthazzar were changing together. You worked out that contact mattered, and tied yourselves together with rope so the company could share what happened instead of drifting apart.",
            "You encountered the shard-bearing people guarding the path. They described themselves as protectors, keeping outsiders from interrupting a ceremony. Some had escaped lives they spoke about quite openly. They carried black crystal grown through their bodies.",
            "Those shards let them work with the mountain’s distorted time. During the fighting, they could deliberately take extra actions at a cost to themselves.",
            "You fought them on the narrow mountainside. People were thrown toward the drop. Orion broke spell concentration with his music. Ylva transformed. Ismara intercepted a firestorm. Saijah brought down the remaining zealot.",
            "The crystal was woven through those people. When you removed it, their bodies aged and changed until they came apart.",
            "Alfonso gained the obsidian skeleton he could use as a body.",
            "During that encounter, GEAR went over the edge. By the time you noticed he was missing, he had already begun making his way back up alone. Ismara later worked on ways to help him travel safely over the ice.",
            "You continued upward."
          ]
        },
        {
          "id": "de1deb2a-e072-41f1-b5af-6ec8b091cc25",
          "kind": "gmNote",
          "text": "Source: The Narrative/chapter 27.txt, Parts I–V; chapter 28.txt, Part I. GEAR’s fall is an established event, not a new accusation or forced interpretation of the party’s intentions."
        }
      ],
      "enemies": [],
      "exits": [
        {
          "id": "bleeding-return:b4",
          "description": "Continue the recap",
          "targetSceneId": "bleeding-return:recap-5"
        }
      ],
      "tags": [],
      "schemaVersion": 2,
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "subtitle": "Temporal changes, the rope, the shard-bearing defenders, and GEAR’s fall."
    },
    {
      "id": "bleeding-return:recap-5",
      "title": "05 — The other stair and High Hrothgar",
      "type": "set-piece",
      "kind": "scene",
      "blocks": [
        {
          "id": "d4f0243c-2942-403d-a167-5b806972d1d5",
          "kind": "readAloud",
          "paragraphs": [
            "Saijah followed the white stag away from the marked path. She summoned a gull, named her Petunia, and sent word back to the company.",
            "The stag led her to another stairway and an old inscription. It described a door beneath the summit that would open to a company speaking together in true need.",
            "You chose to take that route.",
            "Along it were the animal totems: enormous carvings, and living animals larger than their ordinary counterparts. Ylva stopped before the fox carving. You took rubbings as you passed. Saijah’s headache eased for a time.",
            "The route eventually rejoined the main Steps, where you encountered the troll.",
            "You tried to pass it under magical concealment. Moving Bjorn and Mable left a trail in the snow. The troll followed it and struck them.",
            "Mable died there.",
            "You drew the troll away long enough to get clear and continued to High Hrothgar.",
            "Arngeir recognized Klimmek’s pack. You told him about Ivarstead and asked the Greybeards to intervene. You argued with them about what was happening below.",
            "Their answer remained that the Voice was not for this.",
            "Arngeir did explain that something was attacking the root of the mountain. The Throat was one of the Towers holding the world together. A door beneath the monastery led toward the working.",
            "That door was inside the troll’s den."
          ]
        },
        {
          "id": "6e3494ed-af20-4f2f-ba73-115a1eea05f5",
          "kind": "gmNote",
          "text": "Source: The Narrative/chapter 28.txt, Parts II–VI. Recount the first pass by the troll before the return fight; do not collapse the two visits into one battle."
        }
      ],
      "enemies": [],
      "exits": [
        {
          "id": "bleeding-return:b5",
          "description": "Continue the recap",
          "targetSceneId": "bleeding-return:recap-6"
        }
      ],
      "tags": [],
      "schemaVersion": 2,
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "subtitle": "Petunia, the totems, Mable’s death, and the Greybeards’ answer."
    },
    {
      "id": "bleeding-return:recap-6",
      "title": "06 — Returning to the den",
      "type": "set-piece",
      "kind": "scene",
      "blocks": [
        {
          "id": "6369f883-99e8-4f92-a6c5-d1491967572c",
          "kind": "readAloud",
          "paragraphs": [
            "You went back down and fought the troll.",
            "The black sap changed its body as the fight continued. New arms grew from it. Your attacks stripped its defenses. Ismara used telekinesis to work a blade against it. Alfonso attacked with fire. Orion’s music, the atronachs, and the rest of the company kept pressure on it.",
            "Orion went down and Varon brought him back. Other members of the company were injured and pulled back into the fight.",
            "Saijah took skooma and attacked from the air.",
            "When the troll began drawing Mable’s remains into its body, Bjorn charged it and tore her free. He later put himself between the creature and Ylva, taking a blow that almost killed him.",
            "Saijah delivered the finishing shot.",
            "Afterward, Ismara collected the black sap in an ice container. Bjorn knelt with Mable’s remains against his chest. Mila put her arms around him.",
            "Saijah tried to join them. Mila held out a hand and stopped her.",
            "At the sealed wall, Hircine offered Saijah relief from the noise and pain in her head. He wanted the hawk talon. He also offered freedom from the consequences of taking skooma.",
            "Ylva urged her to accept.",
            "Saijah chose Kynareth. Hircine withdrew, and the pain and crash returned.",
            "While the company worked on the inscription, Bjorn started loading Mable onto Balthazzar. Mila helped with the ropes. He intended to walk to Morthal and bury her in the marsh.",
            "You asked him to stay.",
            "You brought up Mila’s safety. You reminded him that you were trying to look after him as he had looked after you. Orion called Mable a Lantern. Ismara made an ice casket to preserve her for the journey home.",
            "You gathered around Bjorn and held him while he cried.",
            "He stayed with you."
          ]
        },
        {
          "id": "0311c342-d4e4-4f32-b3eb-397aebabdccf",
          "kind": "gmNote",
          "text": "Source: The Narrative/chapter 29.txt, the troll fight and aftermath; chapter 30.txt, Parts I–II. Do not reveal Mila’s unspoken history as the explanation for her raised hand. Burial remains owed."
        }
      ],
      "enemies": [],
      "exits": [
        {
          "id": "bleeding-return:b6",
          "description": "Continue the recap",
          "targetSceneId": "bleeding-return:recap-7"
        }
      ],
      "tags": [],
      "schemaVersion": 2,
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "subtitle": "The troll fight, Hircine’s offer, and persuading Bjorn to stay."
    },
    {
      "id": "bleeding-return:recap-7",
      "title": "07 — The vault",
      "type": "set-piece",
      "kind": "scene",
      "blocks": [
        {
          "id": "f9ad55e1-c048-4913-83b7-797205c7959c",
          "kind": "readAloud",
          "paragraphs": [
            "You returned to the Greybeards for the translation, then came back to open the wall.",
            "Every voice had to speak together. GEAR’s vocal mechanism kept a timing he couldn’t change, so everyone practiced matching him.",
            "You spoke in his rhythm. The mountain answered, and the wall opened.",
            "The Vault of the Return lay beyond it: Atmoran carvings, mammoth ivory, bronze tablets, and records of the original Five Hundred Companions. Ylva stood looking at the history of the order she had belonged to. Esbern began writing everything down.",
            "Saijah found the returning arrow beneath Kyne’s hawk.",
            "Alfonso found the funeral terrace and its scriptures: the dead laid out for birds, wolves, fungi, and decay to return them to the world. Ylva joined him there. They spoke about the wolf, the bones, and the way the Companions had treated her appetite.",
            "Orion and Nora examined the chained musical stele. They learned that a counter-tone could break the enchanted bindings described in its inscriptions. Orion took a rubbing.",
            "Ismara had built GEAR a mechanical harness to help him cross the ice.",
            "Later, Bjorn asked to speak to Davinia. Ismara yielded the surface. Davinia sat beside him with her cloak around them while he looked at the hands he remembered from thirty years earlier.",
            "She remained present afterward. She fitted Mila’s armor and found her a stone spear. Alfonso helped Mila try to make fire; she produced a shock spell instead.",
            "Near the inner bronze doors, you found Jasper Avalon’s journal.",
            "You had left him for dead in the Pale Lady’s tomb. The early pages described hunger, freezing, and prayers to Arkay. The later pages described rescue by the Dawn and work on five anchors beneath the mountain."
          ]
        },
        {
          "id": "f73a98f7-7c0e-41e5-bf61-55b15aa3a818",
          "kind": "gmNote",
          "text": "Source: The Narrative/chapter 30.txt, Parts III–IV. Keep the stele’s private patron intervention, Ismara’s private handling of Davinia, and Varon’s private plea to Alfonso out of this shared recap. The wording and order of the approved recap are preserved; the harness paragraph is a recollection of work completed before the vault."
        }
      ],
      "enemies": [],
      "exits": [
        {
          "id": "bleeding-return:b7",
          "description": "Continue the recap",
          "targetSceneId": "bleeding-return:recap-8"
        }
      ],
      "tags": [],
      "schemaVersion": 2,
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "subtitle": "The company’s shared cadence, discoveries, Davinia’s return, and Jasper’s journal."
    },
    {
      "id": "bleeding-return:recap-8",
      "title": "08 — Meeting Gaelen",
      "type": "set-piece",
      "kind": "scene",
      "blocks": [
        {
          "id": "bfefa239-d75b-433b-8319-bbf977e0a167",
          "kind": "readAloud",
          "paragraphs": [
            "Beyond the bronze doors, you found the undercroft.",
            "Red channels crossed the floor toward the mountain’s exposed root. Black sap ran through cracks in the stone. Five obsidian anchors stood around it, with crimson-robed figures tending the working.",
            "Gaelen welcomed you.",
            "He knew who you were. He knew about changes you had made to yourselves. When you questioned him, he said Mehrunes Dagon had told him about you.",
            "He described the world as a prison built from fixed laws: time, flesh, sickness, death. He argued that your victories kept people alive within those same conditions. Someone you healed could become sick again. Someone you saved would eventually die.",
            "He wanted to change those conditions. He asked you to help him.",
            "He spoke to Saijah about the dying roots and whether healing required allowing them to change. He spoke to Alfonso about placing his soul outside his original body. He challenged Davinia’s claim that she had acted only to protect herself, pointing to what she had done for other people.",
            "When asked what happened if you refused, he said he would let you go and hoped you might speak again.",
            "When questioned about the danger of his work, he said that he and his followers had chosen to risk their lives for it.",
            "GEAR recognized something in the machinery."
          ]
        },
        {
          "id": "c8bd3931-b044-4079-a3d8-a6baf1e2c9a1",
          "kind": "gmNote",
          "text": "Source: The Narrative/chapter 31.txt, Parts II–IV. Present Gaelen’s claims as his claims, not objective guarantees about what the Unmaking will preserve. His invitation and the Lanterns’ responses are historical events, not instructions for their current choices."
        }
      ],
      "enemies": [],
      "exits": [
        {
          "id": "bleeding-return:b8",
          "description": "Continue the recap",
          "targetSceneId": "bleeding-return:recap-9"
        }
      ],
      "tags": [],
      "schemaVersion": 2,
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "subtitle": "Restore Gaelen’s stated case and the offers the company heard."
    },
    {
      "id": "bleeding-return:recap-9",
      "title": "09 — GEAR’s objection and the paused fight",
      "type": "combat",
      "kind": "scene",
      "blocks": [
        {
          "id": "continuation-review:b53",
          "kind": "gmAlert",
          "text": "HISTORICAL PAUSE POINT. Play subsequently continued through Chapter 32. The precise CURRENT pickup is the linked scene below; GEAR’s decision here has since been resolved."
        },
        {
          "id": "5b09fd05-84f2-45c8-bf83-0fa259e348e3",
          "kind": "readAloud",
          "paragraphs": [
            "Gaelen asked GEAR what his makers had discovered, what had happened to them, and why he had remained.",
            "GEAR began considering the working. He asked Alfonso and Saijah about his purpose. You told him that he could choose for himself and that you valued him as a companion.",
            "He continued examining what was happening.",
            "When asked whether the ritual would extinguish life, GEAR distinguished it from the event that had erased his makers. He said this would do something else.",
            "You chose to oppose the ritual.",
            "Alfonso told Gaelen his arguments made sense, but that he would not accept change that happened without his name on it.",
            "One of the hooded figures revealed himself as Jasper Avalon.",
            "Jasper said the Dawn had found him when he was freezing and praying for help. He believed they had saved him. He chose to defend them.",
            "Jasper set his own pace within the mountain’s distorted time. He cast Daedra Flesh, summoned the needles, and attacked.",
            "You began damaging the anchors. Jasper intercepted attacks on the working. Davinia drove him into an anchor with telekinetic force. Bjorn and Ylva also attacked the array.",
            "GEAR asked you to stop.",
            "He said the technology could help him understand what happened to his people. You offered to help him find answers afterward. He asked how. You continued with the attack while he considered what you had said.",
            "Mila cast Flames during the fighting. Gaelen congratulated her and Alfonso.",
            "Gaelen also addressed Ylva about the packs that had rejected her. She stayed with Alfonso.",
            "Jasper completed another turn: a firestorm, lightning against Davinia, and fire against Saijah and Ylva.",
            "Gaelen continued turning the anchor while he asked you to work together.",
            "That is the moment we stopped."
          ]
        },
        {
          "id": "82c3e092-930b-4521-bdf6-19a3e973cc24",
          "kind": "gmNote",
          "text": "After the recap, let the table ask questions. Then confirm positions, resources, and conditions before resuming initiative. Play remains paused while this is done."
        },
        {
          "id": "dcfd75df-f3e6-4dab-a201-77557c1b8a0c",
          "kind": "gmNote",
          "text": "Sources: The Narrative/chapter 31.txt; raw transcript attachment 20fe87e2-ac3e-4f3f-9f57-7ba629190005/pasted-text.txt; scratch/SCENE_22_PICKUP_AND_MECHANICS_AUDIT.md. The current approved GEAR angle in FIRE_B_SESSION_RUNSHEET.html:1722 is investigation of the Dwemer disappearance; Ismara already gave him purpose. No final defection has been resolved."
        },
        {
          "id": "continuation-review:b54",
          "kind": "exit",
          "description": "Now restore the actual Chapter 32 continuation",
          "targetSceneId": "bleeding-return:pickup"
        }
      ],
      "enemies": [],
      "exits": [
        {
          "id": "bleeding-return:b9",
          "description": "Check the existing fight before resuming",
          "targetSceneId": "bleeding-return:pickup"
        }
      ],
      "tags": [],
      "schemaVersion": 2,
      "moduleId": "bleeding-return:tonight-2026-11-30",
      "subtitle": "The unanswered investigation, Jasper’s allegiance, and the precise narrative pickup."
    }
  ],
  "sourcePath": "C:\\Users\\fbrown\\Projects\\Frogs-5-skyrim\\Toryggs legacy\\Adventure modules\\choice gate 3\\The Bleeding Stair - Continuation Review.module.json",
  "tierTables": [],
  "schemaVersion": 2,
  "badge": "TONIGHT · CURRENT FIGHT + VARON + NORA",
  "navTitle": "START → FIGHT → VARON / NORA → OUTCOME",
  "description": "Current Chapter 32 continuation. Shared pool 239; approved needle ladder; Varon cure and retention; Nora complete contact scene, irreversible parental loss and Augur research path. Historical recap optional. Existing browser saves untouched."
};
