/* Generated content only: build_final_three_rounds.ts. Prior editions remain in the campaign archive. */
import type { CampaignModule } from "@/types/campaign";
export const BLEEDING_STAIR_RETURN: CampaignModule = {
  "id": "bleeding-return:finale-2026-12-09:companions",
  "name": "The Bleeding Stair — TONIGHT · 9 December · Three Rounds · Companions",
  "badge": "9 DECEMBER · FINAL THREE ROUNDS",
  "navTitle": "ADDRESS → PICKUP → THREE ROUNDS → OUTCOME → CARE → ROAD",
  "description": "Current finale plus full Bjorn, Mila, Ylva and Varon ability-reveal scenes. Ismara next; 175 shared remaining (GM recollection); three cycles remain. Varon cure/Nora contact already played. Updated edition preserves prior saves and combat control IDs.",
  "sourcePath": "C:\\Users\\fbrown\\Projects\\Frogs-5-skyrim\\Toryggs legacy\\Adventure modules\\choice gate 3\\The Bleeding Stair - Final Three Rounds.module.json",
  "schemaVersion": 2,
  "tierTables": [],
  "scenes": [
    {
      "id": "bleeding-finale-1209:address",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "00 — Before we start: table address",
      "subtitle": "Read these bullets first, outside the fiction. No clock is running.",
      "kind": "endings",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b1",
          "kind": "list",
          "title": "READ TO THE TABLE",
          "items": [
            "Before we start, I want to talk about a few things from last session. Please let me finish, and then I want to hear any questions or concerns.",
            "I love running this game with you guys. Sometimes the way disagreements go doesn’t feel good to me, though, and I want us to handle those moments differently so we can all enjoy being here.",
            "I also want you to remember what goes into this. Hasbro has about four and a half thousand employees. I’m one person building FROGS—the rules, the story, the app, all the session prep—around a full-time job and other obligations. That’s the scale I’m competing with, and I’m mostly keeping up. I’m proud of that. But give me some grace here, guys. When we encounter something I haven’t anticipated, I need room to figure it out without it becoming an argument.",
            "Every part of this is something I’ve had to make, learn, or work out. I make time every week to keep developing it and give us something to play. There are going to be gaps, mistakes, and interactions I haven’t considered yet. Finding those is part of developing the game.",
            "You guys are helping shape what FROGS will be when I release it. Your questions and feedback matter. I want to know when something is confusing, doesn’t work, or could work better. What I need is for us to identify the problem, make a workable call for the session, and come back to improving the rule afterward.",
            "Arric, we talked separately, and I understand now that you felt I was limiting your creativity with the dust cloud. You can describe it as an amorphous cloud. That’s fine. The 2×2 space is its mechanical footprint: we need to know where it is on the board, who’s inside it, and how somebody gets out. That lets us actually play out what you created. Your description and that mechanical boundary can both exist.",
            "Where I need us to stop is the debate and haggling after I’ve explained that boundary. Asking what I mean is fine. Continuing to bargain over the size or shape after I’ve clarified it holds everyone’s turn up and makes it difficult to run the game.",
            "The spell-absorption disagreement is another example. It’s frustrating when something stops an ability you were excited to use. You can ask how the interaction works, and you can tell me if you think I’ve missed a rule. But Jasper’s player needs room to use his character’s abilities too. Once we’ve resolved the interaction, we need to keep playing rather than keep arguing until the outcome changes.",
            "Ava, we talked separately too. I understand that being my little sister affects how we talk to each other. But while we’re at the table, I need the same consideration from you that I’m asking of everyone else.",
            "When you said I was turning the story how I wanted it to go during Varon’s scene, that didn’t feel good. If you think your choice isn’t being respected, ask me what you can affect or why I’m resolving it that way. I’ll explain. Please give me that opportunity before assuming I’m deciding the outcome against you.",
            "These examples are about expectations for all of us. Our relationships outside the game don’t change the need to listen to each other while we’re playing.",
            "Questions are welcome. If you don’t understand a ruling, an ability, or what’s happening in a scene, ask. If I’ve explained something badly, tell me. If you have a rule in front of you that contradicts what I said, show me. I want us working from the same information.",
            "Once I’ve heard you, clarified the situation, and made the call, the debate needs to stop so play can continue. You can still disagree. We can write it down and revisit it afterward. We don’t need to settle the permanent design of every rule in the middle of somebody’s turn.",
            "Sometimes I’ll allow an improvised use beyond an ability’s written description because your idea is cool and I want to make it work. I want to keep doing that. Those allowances have the limits established for that particular use; they don’t automatically expand the ability forever. If we can’t settle those limits quickly, we’ll use the written ability for now and discuss the extra use later.",
            "I’m going to make mistakes. So will you. We should be able to correct each other without shouting, talking over each other, or making it personal. Being treated respectfully doesn’t depend on any of us getting everything right.",
            "If that starts happening, we’ll pause. If it continues after the pause, we’ll stop for the night. I want to keep running this campaign, and I need it to remain something I enjoy too.",
            "Before we resume, one thing I missed last session: Varon’s treatment stopped his chronic pain and gave him two additional Minor Actions, for three total per ordinary turn. That was already part of the treatment; I forgot to announce it.",
            "I want your creativity. I want your feedback. I want to see the choices you make and the things you come up with that I never anticipated. I just need some understanding, some trust, and enough room to run the game while we figure those things out together.",
            "Does anyone have questions or concerns before we get back into the campaign?"
          ]
        },
        {
          "id": "bleeding-finale-1209:b2",
          "kind": "stop",
          "text": "Hear questions and concerns. Agree the conduct expectations before entering initiative. This is not a character speech or a loyalty test."
        },
        {
          "id": "bleeding-finale-1209:b3",
          "kind": "gmNote",
          "text": "Approved address preserved verbatim. The staff comparison uses the previously checked 2025 Hasbro worldwide headcount (4,520); no new claim about the size of a dedicated D&D team."
        },
        {
          "id": "bleeding-finale-1209:b4",
          "kind": "exit",
          "description": "Restore the actual pickup",
          "targetSceneId": "bleeding-finale-1209:pickup"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-finale-1209:pickup",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "01 — Where we actually stopped",
      "subtitle": "Ismara next. 175 shared HP. Three cycles remain. No companion-scene replay.",
      "kind": "opening",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b5",
          "kind": "gmAlert",
          "text": "START HERE AFTER THE ADDRESS. 175 remaining is the GM’s provisional recollection, not a reconstructed maximum. Retain actual character sheets, positions, dead keepers and spent resources. The fight has not ended."
        },
        {
          "id": "bleeding-finale-1209:b6",
          "kind": "readAloud",
          "paragraphs": [
            "You are still in the undercroft beneath the mountain. Red light runs through the channels joining the obsidian anchors. The note beneath the floor is still sounding.",
            "Varon’s scars have closed. You saw him turn his wrist and run his thumb along his jaw, testing where the pain had been. He said it had stopped.",
            "Nora’s contact with her parents has ended. The broken shapes above her hands disappeared when Gaelen closed the connection. Saijah took the sheet he wrote and put it in her satchel. The anchors were still active when we stopped."
          ]
        },
        {
          "id": "bleeding-finale-1209:b7",
          "kind": "list",
          "title": "SAY THE MECHANICAL PICKUP ALOUD",
          "items": [
            "We resume on Ismara’s turn. The five obelisks have ONE shared pool, currently 175 remaining. Their DR is 10. Damage to any one reduces that same pool; one area attack does not multiply across the obelisks.",
            "The ritual now has three full initiative rounds left. The array is carrying the final sequence; stopping Gaelen’s actions alone will not stop it. Bringing that shared pool to zero shuts it down immediately. I will mark the end of each round so the deadline is clear.",
            "Jasper is under the paralysis ruling we settled: one full round paralyzed, followed by his next turn without Minor Actions. Attacks that hit him during that full paralysis are critical hits, as announced at the table. The effect is already in place; we are not making you cast or pay for it again.",
            "Ismara had seven lodged needles at the last recorded count. Adjust only for a removal that actually happened. Varon now has three TOTAL Minor Actions on an ordinary turn. His cure does not refill HP or FP."
          ]
        },
        {
          "id": "bleeding-finale-1209:b8",
          "kind": "stop",
          "text": "Restore the map together. Ask everyone for their actual HP/FP and active conditions. Ask Jasper’s player for his current defenses, potion stock and spent absorptions. Agree any missing number openly and write it in the ledger. No resources are reset."
        },
        {
          "id": "bleeding-finale-1209:b9",
          "kind": "card",
          "title": "Continuity that stays settled",
          "items": [
            "GEAR chose the Lanterns because Davinia showed that the useful data was already in his records. Do not reopen his loyalty. Further scan/sample work is a separate reward track.",
            "Varon accepted the cure. Nora accepted the contact and received the working; Saijah holds it. Do not stage another offer, ask for renewed consent, refund their earlier costs, or narrate the encounters as unplayed.",
            "Nora saw deterioration. The complete protection/battery mechanism was not clearly disclosed in the recovered play. Explain it only through a present examination or conversation, not as something every character already knew.",
            "Orion took skooma. Preserve his actual dose, effects and time remaining; none is refilled by the real-world break.",
            "Ylva, Bjorn and Mila are settled companions. Mila remains aged. Mable’s remains are preserved in the upper den with Balthazar. Esbern is outside the bronze doors, not in this fight.",
            "The dust cloud may be amorphous in description; its board footprint is 10 feet by 10 feet (2×2 squares). It does not follow targets or grow without the actual action/ability. That boundary is already settled."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:b10",
          "kind": "exit",
          "description": "Open the live round ledger and run Ismara’s turn",
          "targetSceneId": "bleeding-finale-1209:combat"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-finale-1209:combat",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "02 — LIVE: three rounds",
      "subtitle": "Keep this open for initiative. Reference cards and both endings are one jump away.",
      "kind": "combat",
      "type": "combat",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b11",
          "kind": "gmAlert",
          "text": "Each cycle has one end pulse, not one pulse per action. Resolve final-action damage first. Zero pool at any time → shutdown. Third pulse with positive pool → completion. Do not wait for a companion scene."
        },
        {
          "id": "bleeding-finale-1209:b12",
          "kind": "combat",
          "combat": {
            "title": "FINAL THREE ROUNDS — persistent ledger",
            "objective": "175 SHARED remaining · DR 10 · three cycles from Ismara boundary · shared zero stops the array immediately · final pulse resolves only after the cycle’s last action.",
            "statusFields": [
              {
                "id": "bleeding-finale-1209:field:rounds",
                "label": "Ritual rounds remaining",
                "initial": "3"
              },
              {
                "id": "bleeding-finale-1209:field:pool",
                "label": "Shared obelisk HP remaining",
                "initial": "175"
              },
              {
                "id": "bleeding-finale-1209:field:boundary",
                "label": "Round boundary / initiative",
                "initial": "Immediately before Ismara; preserve existing initiative"
              },
              {
                "id": "bleeding-finale-1209:field:paralysis",
                "label": "Jasper paralysis boundary",
                "initial": "Mark one full cycle from the cast; then next Jasper turn has no Minors"
              },
              {
                "id": "bleeding-finale-1209:field:needles",
                "label": "Lodged needles",
                "initial": "Ismara 7; other victims use actual counts"
              },
              {
                "id": "bleeding-finale-1209:field:jasper",
                "label": "Jasper current HP / FP / defense",
                "initial": "Read actual sheet; no reset"
              },
              {
                "id": "bleeding-finale-1209:field:spent",
                "label": "Spent absorptions / potions / powers",
                "initial": "Read actual sheet; critical paralysis exception already resolved"
              },
              {
                "id": "bleeding-finale-1209:field:zone",
                "label": "Current weather zone",
                "initial": "Use saved zone; keep it until shutdown or completion"
              },
              {
                "id": "bleeding-finale-1209:field:stations",
                "label": "Living keepers / stations",
                "initial": "Only actual survivors and map positions"
              },
              {
                "id": "bleeding-finale-1209:field:intact",
                "label": "GEAR intact scan",
                "initial": "Unknown — check actual actions"
              },
              {
                "id": "bleeding-finale-1209:field:released",
                "label": "GEAR released scan",
                "initial": "Unknown — check actual actions"
              },
              {
                "id": "bleeding-finale-1209:field:sample",
                "label": "GEAR sample",
                "initial": "Unknown — check inventory"
              },
              {
                "id": "bleeding-finale-1209:field:quiet",
                "label": "Quiet Wish already heard?",
                "initial": "Unknown — deliver at most once if not already played"
              },
              {
                "id": "bleeding-finale-1209:field:varon",
                "label": "Varon outcome",
                "initial": "Cured; 3 total Minors; Stage 0; stay/leave unresolved"
              },
              {
                "id": "bleeding-finale-1209:field:nora",
                "label": "Nora / working / Augur",
                "initial": "Contact closed; Saijah has working; Augur lead not yet played"
              },
              {
                "id": "bleeding-finale-1209:field:result",
                "label": "Ritual / Gaelen / Jasper result",
                "initial": "Unresolved"
              },
              {
                "id": "bleeding-finale-1209:field:reconstruct",
                "label": "Agreed reconstructions / promises",
                "initial": "Record any agreed numbers, not assumed facts"
              }
            ],
            "trackers": [],
            "cards": [
              {
                "id": "bleeding-finale-1209:legacy:return-jasper-card",
                "title": "Jasper — guest player",
                "controller": "player",
                "items": [
                  "CURRENT: Jasper is paralyzed under the settled critical-cast exception. No purchased Tempo, reaction, Bonus or Free action bypasses the lost-action interval. After the full paralysis ends, his following turn has no Minors. Use actual saved HP/FP, potions and defense duration; never restore the earlier stock.",
                  "Might4 / Agility6 / Magic19 / Guile12. Hollow Heart: each enemy starting a turn within15ft loses2FP; Jasper gains those FP without a cap. No invented FP gain for creatures that have no FP left.",
                  "Guest player chooses Jasper’s words, targets, and decisions. His intended objective is lethal; protect the anchors when disruption is imminent, protect Gaelen if directly threatened, otherwise hunt a decisive target. Gaelen never orders an attack. Array shutdown does not automatically kill Jasper.",
                  "Full spell costs, defenses, needles, personal Tempo, and absorption rules: expand the Jasper card directly below these controls."
                ]
              },
              {
                "id": "bleeding-finale-1209:legacy:return-assistants-card",
                "title": "Dawn station keepers — GM",
                "controller": "gm",
                "items": [
                  "TEMPLATE ONLY, not current survivors: originally four station keepers (six presences total with Gaelen/Jasper). Preserve actual map pieces if the GM placed a different number. Might18 / Agility16 / Magic14 / Guile8; HP160 each, DR16, FP0. MasterTL1 row is already scaled: do not multiply again.",
                  "Each normally has1Major+1Minor, modified by chosen mountain Tempo while graft intact. Their station Major maintains their position in the working; it does not heal anchors, increase DR or alter tonight’s three-round clock. The array now completes independently unless its shared pool reaches zero. Minor moves/repositions. A keeper forced off station can fight but cannot also maintain it.",
                  "Tool attack: Major, reach5ft, Might18,33 physical before DR. Limited interpose and graft rules are expanded in the keeper card directly below."
                ]
              },
              {
                "id": "bleeding-finale-1209:legacy:return-gear-card",
                "title": "GEAR — live study",
                "items": [
                  "On GEAR’s actual turn: intact scan Major,6FP,60ft line of sight. Released-anchor scan another Major,6FP. Retrieve an obsidian sample at reach with Minor or accept one from an ally. Study can happen during the fight.",
                  "Record all three evidence fields. Spend12FP from his current pool. If insufficient, he reports the shortage; use an actual recharge or another agreed solution, not a refill.",
                  "The party can attack a different anchor during his scan. Intact data remains after that anchor breaks. A released scan after disruption is valid. If every intact anchor is lost first, retain partial data without the full officiant unlock.",
                  "Scanner benefit: announce actual integrity/DR; next ally attack against that target has Advantage. The study neither repairs nor accelerates the working. Reward: competence for the future Razor procedure, not the answer to the Dwemer disappearance."
                ]
              },
              {
                "id": "bleeding-finale-1209:legacy:return-gaelen-card",
                "title": "Gaelen — never an attacking combatant",
                "items": [
                  "Responds briefly while the final sequence runs. Never attacks, summons, uses Nymic Scream or acquires a new combat phase. Help already given remains real if he dies, escapes or loses. Quiet Wish only if not already heard.",
                  "If hit: HP40,FP35; DR22 physical/23 spells; Might8,Agility17,Magic21,Guile15. Start-turn regeneration5; Burning doubles it; Frost or Saijah’s Purifying Strike stops next regeneration. First0: Avoid Death→5. Cornered, he attempts early phase; resolve an actual player counter.",
                  "Early escape before the array is neutralized leaves the working active. Use the early escape ending, not an earned-shutdown paragraph. If players earn his death, it stands."
                ]
              }
            ],
            "triggers": [],
            "enemies": [],
            "tierNote": "Weather rolls are per character turn. Advance round is only a log control; manually update Ritual rounds remaining."
          }
        },
        {
          "id": "bleeding-finale-1209:b13",
          "kind": "card",
          "title": "Clock — exact execution",
          "items": [
            "GM CHANGE FOR TONIGHT: exactly THREE full initiative cycles from this pickup. Mark the boundary immediately BEFORE Ismara’s current turn. Round 1 ends when initiative returns to that boundary after every scheduled participant has had its turn opportunity. Lost/skipped/paralyzed turns still occupy their place. Do not end a round just because Ismara acts. Preserve the existing order.",
            "Implementation for the fixed finish: the already-running array now carries its own final three pulses. Ordinary opposition, attacking Gaelen, his incapacity or his departure does not pause those pulses. Shared zero is the explicit shutdown. This replaces the old unopposed-only / Major-maintenance completion procedure; it is a new GM pacing ruling, not recovered play. Tell the players the rule before resuming. Keepers cannot secretly add time or restore array HP.",
            "Resolve the ENTIRE final action of the cycle, all damage and immediate triggered effects, before its pulse. If that action reaches shared zero, shutdown wins; completion does not occur. If the pool remains above zero at the third pulse, completion happens immediately. No extra grace round, pending mandatory speech, or protected villain departure.",
            "Round 1: 3 remaining → 2. Round 2: 2 → 1. Round 3: 1 → 0 and completion if array still active. Update the Rounds remaining field manually. The app’s Advance round advances the log number ONLY; it does not decrement that field or run the ending. Do not press it mid-cycle.",
            "Jasper’s purchased Tempo, Unmoored extra turns, delayed actions and changed initiative NEVER create additional clock pulses. If an initiative reroll crosses the boundary, finish each actor’s one scheduled opportunity for this cycle, then establish the new order for the next cycle. No duplicated or lost turns from a reroll.",
            "Address, recap, rules clarification, safety pause and breaks consume no fictional rounds. In-character conversation uses brief exchanges on real turns; a truce does not stop the array. If they withdraw, keep counting the same rounds while resolving actual movement and pursuit. No new environmental damage or blocked exit is added merely to force a finale."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:b14",
          "kind": "card",
          "title": "Current paralysis / absorption — settled table exception",
          "items": [
            "The critical Mass Paralysis is already resolved. Jasper lost one complete round of actions; on his next turn after that interval he loses his Minors. Keep the exact cast boundary if known; otherwise agree the one-cycle boundary before Ismara resumes. Do not restart the duration every round.",
            "During the full paralysis, successful attacks on Jasper are critical, as the GM announced. They still need to hit and still apply DR. No free hits or retrospective re-roll of completed damage.",
            "The absorption charge used on that interaction stays spent. Refund only the spell’s actual base FP cost if that refund was not already recorded. Do not apply Unmaking again to erase the settled paralysis or forbid its caster from acting again.",
            "This is the table’s specific critical-cast / PC-on-PC absorption resolution. Other absorption charges retain their written behavior. Do not silently change a PC’s ability to match a new universal exception."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:b26",
          "kind": "choices",
          "prompt": "At the end of the full cycle",
          "options": [
            {
              "id": "bleeding-finale-1209:o17",
              "label": "First pulse — mark 2 remaining",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b15",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The red sap rises another span along the obsidian. The note beneath the floor grows louder. Dust lifts from the channels and hangs above them."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b16",
                  "kind": "gmNote",
                  "text": "Set Rounds remaining to 2. Advance the log round once. Return to the established boundary; no interruption or free actions are granted by this description."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o21",
              "label": "Second pulse — mark 1 remaining",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b18",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The sap reaches the upper edges of the keystones. The separate notes settle into one. Red light gathers at the tips of the anchors."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b19",
                  "kind": "text",
                  "text": "SAY: One round remains. The next pulse completes the ritual if the array is still active."
                },
                {
                  "id": "bleeding-finale-1209:b20",
                  "kind": "gmNote",
                  "text": "Set Rounds remaining to 1. Advance the log once. Give every scheduled actor its final round opportunity before the last pulse."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o23",
              "label": "Third pulse — array still above zero",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b22",
                  "kind": "exit",
                  "description": "Completion: run it now",
                  "targetSceneId": "bleeding-finale-1209:completion"
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o25",
              "label": "Array reached zero, including on the cycle’s last action",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b24",
                  "kind": "exit",
                  "description": "Immediate shutdown: no completion pulse",
                  "targetSceneId": "bleeding-finale-1209:shutdown"
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b27",
          "kind": "exit",
          "description": "Jasper — complete usable rules",
          "targetSceneId": "bleeding-finale-1209:jasper"
        },
        {
          "id": "bleeding-finale-1209:b28",
          "kind": "exit",
          "description": "Needles — player-readable control rules",
          "targetSceneId": "bleeding-finale-1209:needles"
        },
        {
          "id": "bleeding-finale-1209:b29",
          "kind": "exit",
          "description": "Weather, keepers and common actions",
          "targetSceneId": "bleeding-finale-1209:rules"
        },
        {
          "id": "bleeding-finale-1209:b30",
          "kind": "exit",
          "description": "Gaelen: a response, truce or early exit",
          "targetSceneId": "bleeding-finale-1209:gaelen"
        },
        {
          "id": "bleeding-finale-1209:b31",
          "kind": "exit",
          "description": "Saijah at zero HP only",
          "targetSceneId": "bleeding-finale-1209:hircine"
        },
        {
          "id": "bleeding-finale-1209:b32",
          "kind": "exit",
          "description": "Withdrawal or party down",
          "targetSceneId": "bleeding-finale-1209:withdrawal"
        },
        {
          "id": "bleeding-finale-1209:b328",
          "kind": "gmNote",
          "text": "VARON’S MISSED BENEFIT: three total Minors per ordinary turn, only when his actual conditions/Tempo permit. Use those legal actions normally on his controller’s turn. His first voluntary shaping experiment is after danger, on 09D."
        },
        {
          "id": "bleeding-finale-1209:b329",
          "kind": "exit",
          "description": "After danger: Varon’s visible ability reveal",
          "targetSceneId": "bleeding-finale-1209:varon-reveal"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-finale-1209:jasper",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "03 — Jasper: assistant-player reference",
      "subtitle": "Current sheet controls remaining resources. Full costs, action economy and defenses.",
      "kind": "combat",
      "type": "combat",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b33",
          "kind": "gmAlert",
          "text": "No actions while fully paralyzed. Personal Tempo does not bypass it. His guest player still chooses every target, action, surrender or final word."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b212",
          "kind": "card",
          "title": "Jasper — complete spell, Tempo, and defense reference",
          "items": [
            "CURRENT: Jasper is paralyzed under the settled critical-cast exception. No purchased Tempo, reaction, Bonus or Free action bypasses the lost-action interval. After the full paralysis ends, his following turn has no Minors. Use actual saved HP/FP, potions and defense duration; never restore the earlier stock.",
            "Might4 / Agility6 / Magic19 / Guile12. Hollow Heart: each enemy starting a turn within15ft loses2FP; Jasper gains those FP without a cap. No invented FP gain for creatures that have no FP left.",
            "Start of Jasper turn, choose ONCE: 1x = 1Major+1Minor free; 2x = 2Majors+2Minors,10 irreducible HP; 3x = 3+3,20HP, Hard(-4) all rolls; 4x = 4+4,30HP, Very Hard(-6) all rolls and lose next Major. Following a4x turn he is capped at2x. Pay HP first, may not reduce him to0. Reactions/Bonus/Free never multiply.",
            "Incinerate: Major,7FP,13fire to one target + Burning3 at start of next3 turns. Lightning Bolt: Major,1FP,3shock +4FP drain. Fireball: Major,4FP,10primary /5 to others within20ft, Burning1 for3turns. Add Necromage+2 harmful damage only against undead.",
            "Fire Storm: Major+Minor,16FP; centered on JASPER, excludes caster;31fire within30ft, half to50ft, Burning2 for2rounds. Tonight’s explicit rounding ruling: outer band15 before target modifiers. Last session’s remote center, exempt Mila/anchors, and double-target Incinerate remain completed exceptions, not free universal targeting rights.",
            "Ash Shell: Major4FP, target resists Might with Disadvantage from Stability; failure encased2rounds, unable to act and immune to damage. Ash Rune: Major10FP to nearby surface; next enemy approach triggers same shell/resistance. Paralyze: Major10FP, Might resistance with Disadvantage; failure loses next turn.",
            "Bound Needle Swarm: played volley = four individual Magic rolls; each hit 8 fire, sum per victim then apply DR once. Three lodged needles allowed a ten-foot yank. The complete approved ladder is in B and repeated on this page. Disclose it to players before use.",
            "Two separate absorptions: Atronach Stone automatic once/combat; Master Alteration once/encounter requires Magic success, refunds BASE FP. Mark separately. Unmaking adds: original caster loses access to that spell this encounter, takes fire equal to its FP cost, and is Staggered (lose next Major); Jasper gains one zero-FP cast. Tonight’s action ruling: that stolen spell uses its normal action slot; “free” is FP, not a new Bonus action. A successful Unmaking allows a Bonus needle attack at its caster. CURRENT EXCEPTION: the critical paralysis already resolved at the table persists for one full round, then no Minors on the next turn. The charge is already spent; do not rerun Unmaking on that cast.",
            "Daedra Flesh: Major25FP, replaces Ebonyflesh, not another layer. Dragonhide: Major25FP, +10DR for3rounds, would reach60physical/61spell. Verify actual cast/duration; the late transcript does not establish this spell. Stability: Disadvantage on resistance against his Alteration. Magic Resistance+1spellDR is permanent, even when flesh ends.",
            "Ancestor’s Wrath (players guide:65): once/adventure, lasts3 rounds. Each enemy hitting Jasper in melee takes1 fire and catches fire for2 more damage at the start of its next turn. No FP cost specified. Activation uses the app’s racial Bonus category; do not substitute a proximity aura. Avoid Death: first0HP→5HP conscious, once/adventure, noFP. Second0HP: his player’s last words, then death. No added villain actions, phase bars, or Legendary multiplier.",
            "Guest player chooses Jasper’s words, targets, and decisions. His intended objective is lethal; protect the anchors when disruption is imminent, protect Gaelen if directly threatened, otherwise hunt a decisive target. Gaelen never orders an attack. Array shutdown does not automatically kill Jasper."
          ]
        },
        {
          "id": "bleeding-finale-1209:b34",
          "kind": "card",
          "title": "Defense and targeting: do not reprice the past",
          "items": [
            "The last session announced a current defense value and duration. Use the actual saved current DR; do not promote a theoretical stacking maximum to his current DR. The printed spell reference is for a future legal cast, not proof those spells are all running now.",
            "Complete already-resolved casts and table exceptions stand. Future Fire Storm is centered on Jasper as printed; do not charge someone retroactively or replay the earlier dispute. Before an improvised expansion, state its exact action, area and limits, then settle once."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:b35",
          "kind": "exit",
          "description": "Needles — full handout",
          "targetSceneId": "bleeding-finale-1209:needles"
        },
        {
          "id": "bleeding-finale-1209:b36",
          "kind": "exit",
          "description": "Back to live initiative",
          "targetSceneId": "bleeding-finale-1209:combat"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-finale-1209:needles",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "04 — Needle Swarm: give players these rules",
      "subtitle": "Approved four-needle volley and full control ladder. No redesign tonight.",
      "kind": "combat",
      "type": "combat",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b37",
          "kind": "handout",
          "title": "Bound Needle Swarm — player rules",
          "text": "VOLLEY: Major; up to FOUR needles total, allocated before rolling; 30 feet and line of sight. Roll Jasper’s Magic separately for each. Each hit deals 8 fire. Add hits per victim, then subtract that victim’s DR once. Successful needles lodge even when DR absorbs the fire.\n\nBASIC COMMAND: one Minor; one victim; Jasper rolls Magic alone. 1 lodged needle: pull up to 10 feet toward him. 2: pull horizontally up to 10 feet in a chosen direction. 3: pull up to 10 feet in any direction. A basic pull remains basic even if more needles are present. Failure does nothing.\n\nFINE COMMAND: one Major; one victim. 4 needles: precise limb control such as opening a hand. 5: direct whole-body movement up to 10 feet. 6+: compel ONE ordinary weapon attack against a target within the victim’s actual reach.\n\nFINE RESISTANCE: Jasper rolls Magic; victim rolls Might, each against their own score. Jasper fails: nothing happens, no tearing. Jasper succeeds and victim fails: command occurs. Both succeed: lower die wins; a tie favors the resisting victim. If the victim resists a successful command, the victim takes 8 IRREDUCIBLE damage, once per command.\n\nA compelled attack uses the victim’s ordinary attack roll and weapon damage. It cannot force spells, powers, FP spending, power attacks, automatic critical hits, or payment from the victim’s future actions. Physical reach and walls still matter.\n\nREMOVE: one Minor removes one lodged needle. RECALL: Jasper’s existing Free recall removes them without free damage. No passive damage per needle and no new upkeep. Update the count immediately; it changes the available tier.\n\nSUMMON: Bonus, 5 FP; already summoned at this pickup. His absorption-triggered Bonus shot is ONE needle using its own Magic roll and 8 fire, not another four-needle volley. Extra Major slots may each buy a volley; one volley never exceeds four. Bonus/Free actions do not multiply with his Tempo."
        },
        {
          "id": "bleeding-finale-1209:b38",
          "kind": "list",
          "title": "Tell each victim their actual count before the next command",
          "items": [
            "Ismara: 7 at the last recorded count, minus only removals actually made.",
            "All other victims: actual table count. No invented transfer or restoration.",
            "Three hits against DR16: 24 − 16 = 8 damage, with three needles lodged. Two hits on A and one on B: 16 against A and 8 against B, each with its own DR application."
          ]
        },
        {
          "id": "bleeding-finale-1209:b39",
          "kind": "exit",
          "description": "Return to live initiative",
          "targetSceneId": "bleeding-finale-1209:combat"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-finale-1209:rules",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "05 — Weather, keepers and actions",
      "subtitle": "Reference only: these pages never restart the encounter.",
      "kind": "combat",
      "type": "combat",
      "blocks": [
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b58",
          "kind": "card",
          "title": "Tempo at this point of use",
          "items": [
            "Roll d20 at the START of EACH character’s turn, against the current weather zone. This die sets actions, not success. Do not roll once for the whole round. Jasper uses his purchased personal Tempo instead.",
            "Frozen: 0 actions. Dragging: Major OR Minor. In Step: 1 Major + 1 Minor. Quickened: normal +1 Minor. Unmoored: one full extra turn immediately after this one. Resolve the extra turn without recursively rolling another Tempo die (tonight’s explicit anti-loop ruling). Bonus/Free/Reactions do not multiply.",
            "Zone 3: 1–4 Frozen; 5–8 Dragging; 9–12 In Step; 13–17 Quickened; 18–20 Unmoored. ",
            "Zone 2 reference (retain actual pickup zone until shared zero): Zone 2: 1–3 Frozen; 4–7 Dragging; 8–13 In Step; 14–18 Quickened; 19–20 Unmoored. ",
            "Zone 1 reference: 1–2 Frozen; 3–5 Dragging; 6–15 In Step; 16–19 Quickened; 20 Unmoored.  Shared zero ends weather at shared zero, not after an individual anchor count.",
            "At Zone 3, natural 1 or 20 also rolls d20 horror: 1–4 this turn’s attack/spell resolves at the start of your next turn; 5–8 damage already landed last round (if target already acted since, stagger it now instead); 9–12 echo-step 15 feet toward your position last round; 13–16 act twice now, lose next turn; 17–20 reroll initiative at this turn’s end. Mark delayed actions/turn loss visibly. Do not retroactively erase a completed action.",
            "Tide-shard bearers choose their weather result. Called shot Very Hard (-6), or a Sunder specifically targeting the graft, can break it; death also breaks it. Then that bearer rolls normally. Jasper’s bespoke paid Tempo is specified on his card; do not silently replace it with a free generic cheat.",
            "Aging remains part of the mountain: Zone 1 Frozen/Dragging hours, In Step about a day, Quickened several days, Unmoored weeks; Zone 2 doubles and Zone 3 quadruples. Keep the already-played table’s aging scale if it differs. Alfonso accrues rust, not biological aging. Do not explain Bjorn’s exception or reset Mila to a child.",
            "Tonight’s completion is the three-cycle clock, not a real-time alarm. Keep the saved weather zone through this final sequence; do not turn real table debate into extra aging or ritual progress. Shutdown ends this array’s weather. Completion ends this encounter’s weather-action rolls and applies the explicit story consequences on the completion page."
          ]
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b213",
          "kind": "card",
          "title": "Dawn keepers — complete attacks and interception",
          "items": [
            "TEMPLATE ONLY, not current survivors: originally four station keepers (six presences total with Gaelen/Jasper). Preserve actual map pieces if the GM placed a different number. Might18 / Agility16 / Magic14 / Guile8; HP160 each, DR16, FP0. MasterTL1 row is already scaled: do not multiply again.",
            "Each normally has1Major+1Minor, modified by chosen mountain Tempo while graft intact. Their station Major maintains their position in the working; it does not heal anchors, increase DR or alter tonight’s three-round clock. The array now completes independently unless its shared pool reaches zero. Minor moves/repositions. A keeper forced off station can fight but cannot also maintain it.",
            "Ritual tool: Major, reach5ft, own Might roll,33physical before targetDR. No spells, infiniteFP, automatic grapples, AoE, or free parries have been added. They use it against someone physically reaching the station or attacking them, not roam hunting children. Jasper is the mobile lethal threat.",
            "Interpose (tonight’s explicit implementation): once between own turns, Bonus, keeper must already be within5ft of the anchor and physically between the attack and its target. Take that ONE hit instead, using ownDR. No teleportation or compulsory interception of a tone/AoE/attack that does not cross the keeper. A party can move, draw them out, control them, or choose another anchor.",
            "A station keeper incapacitated, shelled, forced away, or choosing to stop cannot interpose. Display the vacated station. Their choice can change through play; no “mindless” immunity to ordinary influence. Spoken assurance alone does not switch their allegiance.",
            "Their tide graft can be targeted Very Hard(-6) or by a Sunder aimed at it. On destruction the bearer rolls the current weather normally. Once the working collapses, the special station obligation ends; ask for surrender/withdrawal, resolve actual hostility, and do not auto-kill survivors."
          ]
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b59",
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
          "id": "bleeding-finale-1209:b40",
          "kind": "card",
          "title": "The shared array — point-of-use arithmetic",
          "items": [
            "Five positions, ONE pool of 175 remaining. No separate bars, no invented maximum, no three-down threshold. DR10 is subtracted from each normal hit. Area damage counts ONCE against the linked array, even if it overlaps several obelisks. Separate attacks each count.",
            "Orion’s counter-tone: Major, Hard Magic (−4), 60 feet and line of sight, 100 bypass damage on success. Failure spends the action. Equality is success with an actual complication; do not turn it into no damage.",
            "Example from this pickup: a successful counter-tone leaves 75. A second successful counter-tone shuts down the array. It need not come from a new round if Orion actually has another legal Major. No mandatory extra phase.",
            "One ordinary 30-damage hit deals 20 after DR10, leaving 155 from the pickup. An area attack with that value also deals 20 to the ONE pool, not 100 because five locations were caught."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:b41",
          "kind": "exit",
          "description": "Return to live initiative",
          "targetSceneId": "bleeding-finale-1209:combat"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-finale-1209:gaelen",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "06 — Gaelen: answer the person in front of him",
      "subtitle": "Short responses on real turns. His help is real; the ritual’s risk is real.",
      "kind": "conversation",
      "type": "social",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b42",
          "kind": "readAloud",
          "paragraphs": [
            "The red light keeps moving through the channels while you speak."
          ]
        },
        {
          "id": "bleeding-finale-1209:b43",
          "kind": "gmAlert",
          "text": "No opening recruitment circuit. Varon’s cure and Nora’s contact already happened. Gaelen never asks them to repay his help. Do not require every argument or scene before an earned shutdown."
        },
        {
          "id": "bleeding-finale-1209:b44",
          "kind": "card",
          "title": "Portrayal and knowledge",
          "items": [
            "He sincerely believes he is saving the world by freeing it from fixed forms. His care is real, sustained after refusal, not a villain mask. He knowingly accepts ending the world as it is; he does not guarantee its inhabitants keep separate selves or memories.",
            "He was surprised by Nora’s request and tried without knowing whether he could help. He has observed the contact’s deterioration; he has no sudden exhaustive Soul Cairn knowledge. He cannot restore her parents.",
            "Varon’s permanent cure does not depend on keeping Gaelen alive, agreeing with him or sparing the working. Do not add a curse, debt or hidden withdrawal clause.",
            "Gaelen’s current HP/FP are whatever remains. Template if needed for an actual attack: HP maximum40, FP maximum35, M8/A17/Magic21/Guile15, DR22 physical/23 spells, start-turn regeneration5 (Burning doubles it; Frost or Purifying Strike stops next regeneration). First zero uses Avoid Death→5 if unspent. No new phase."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:b61",
          "kind": "choices",
          "prompt": "Closest actual player response",
          "options": [
            {
              "id": "bleeding-finale-1209:o47",
              "label": "They ask whether people survive as themselves",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b45",
                  "kind": "spoken",
                  "speaker": "GAELEN",
                  "line": "I don’t know whether we will remember. I don’t know whether we will remain separate."
                },
                {
                  "id": "bleeding-finale-1209:b46",
                  "kind": "stop",
                  "text": "Let the player answer. Their objection does not require discovering a lie. He does not acquire certainty to win the exchange."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o50",
              "label": "They acknowledge his help, but still oppose the ritual",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b48",
                  "kind": "spoken",
                  "speaker": "GAELEN",
                  "line": "You can still stop me."
                },
                {
                  "id": "bleeding-finale-1209:b49",
                  "kind": "gmNote",
                  "text": "Give them the actual shared-array vulnerability in plain GM language if unclear. Kindness is not a demand for their conversion. Continue real turns."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o53",
              "label": "They offer a truce or want to help",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b51",
                  "kind": "stop",
                  "text": "Ask EACH participating player what they actually do. Jasper’s player makes his own decision. Agree extraction, treatment or study in concrete actions. The array continues its three-cycle sequence unless shut down; a conversation does not freeze it."
                },
                {
                  "id": "bleeding-finale-1209:b52",
                  "kind": "exit",
                  "description": "Return to the clock",
                  "targetSceneId": "bleeding-finale-1209:combat"
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o57",
              "label": "They attack, restrain or block his departure",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b54",
                  "kind": "gmNote",
                  "text": "Use actual actions, reach and effects. He does not retaliate. Cornered, he may attempt the already-established phase departure. State that his outline is separating, give eligible players the floor, and resolve their real counters before declaring escape. No new immunity, automatic successful escape, or invented free killing blow."
                },
                {
                  "id": "bleeding-finale-1209:b55",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Gaelen’s outline draws away from his body as he steps across the channel."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b56",
                  "kind": "stop",
                  "text": "Ask the players with a legal response what they do. If there is no response, he leaves. If their actual effect prevents it, he remains. His death is honored; the active array still has its remaining pulses."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o60",
              "label": "A nearby PC can overhear the Quiet Wish — only if not already heard",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b58",
                  "kind": "spoken",
                  "speaker": "GAELEN",
                  "line": "I want it to be perfect. Please... let it be perfect."
                },
                {
                  "id": "bleeding-finale-1209:b59",
                  "kind": "gmNote",
                  "text": "Said over the work, to himself. Not performed to persuade a PC. Mark heard and do not repeat it as a required revelation."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b62",
          "kind": "exit",
          "description": "Back to initiative",
          "targetSceneId": "bleeding-finale-1209:combat"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-finale-1209:shutdown",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "07A — Shared zero: the working stops",
      "subtitle": "Immediate, including on the final action of the third round.",
      "kind": "endings",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b63",
          "kind": "readAloud",
          "paragraphs": [
            "The final shard breaks. The last red channel dims, and the black sap draws back into the fissure beneath it. The note beneath the floor falls away. Loose dust drops onto the stone."
          ]
        },
        {
          "id": "bleeding-finale-1209:b64",
          "kind": "gmAlert",
          "text": "Mark ARRAY NEUTRALIZED, set shared HP to 0 and write STOPPED in Rounds remaining. Cancel all remaining ritual pulses and this array’s weather rolls. No automatic death, resurrection, resource refill, reversal of aging or cure of Eldergleam. Resolve effects already due from the actions actually taken."
        },
        {
          "id": "bleeding-finale-1209:b71",
          "kind": "choices",
          "prompt": "Gaelen’s actual state",
          "options": [
            {
              "id": "bleeding-finale-1209:o68",
              "label": "Alive and present — departure attempt",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b65",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Gaelen releases the shard. His arm shifts a fraction ahead of his body. He steps across the red channel, and his outline draws out behind him."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b66",
                  "kind": "stop",
                  "text": "This is an attempt, not a completed escape. Give eligible players their real counter opportunity now. A counter that actually prevents departure keeps him present. His death or capture stands."
                },
                {
                  "id": "bleeding-finale-1209:b67",
                  "kind": "gmNote",
                  "text": "If no effective counter, mark escaped. If held, continue actual initiative or negotiate custody. No new combat phase, reinforcements or resurrection. He continues to offer no attacks."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o70",
              "label": "Already dead, absent, escaped or captured",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b69",
                  "kind": "gmNote",
                  "text": "Omit the departure text. Keep the earned state. If captured, hear the captors’ terms, resolve actual restraints and continue whatever danger remains. No resurrection to deliver a closing speech."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b78",
          "kind": "choices",
          "prompt": "Jasper and the surviving keepers",
          "options": [
            {
              "id": "bleeding-finale-1209:o74",
              "label": "Still fighting",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b72",
                  "kind": "gmNote",
                  "text": "Continue their real turns under their remaining conditions. Jasper’s personal paid Tempo remains his own ability; mountain weather is off. Broken-array success does not automatically kill him or end the paralysis early. Keepers may defend themselves or withdraw; there is no station to maintain now."
                },
                {
                  "id": "bleeding-finale-1209:b73",
                  "kind": "exit",
                  "description": "Use combat references; clock remains STOPPED",
                  "targetSceneId": "bleeding-finale-1209:jasper"
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o77",
              "label": "Surrender, withdrawal or death has actually settled the danger",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b75",
                  "kind": "gmNote",
                  "text": "Hear actual terms. The guest player controls Jasper’s surrender and last words. Keep dead keepers dead, living captives alive. Pick up only real loot."
                },
                {
                  "id": "bleeding-finale-1209:b76",
                  "kind": "exit",
                  "description": "After immediate danger",
                  "targetSceneId": "bleeding-finale-1209:aftermath"
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b79",
          "kind": "exit",
          "description": "Conditional aftermath once the danger is resolved",
          "targetSceneId": "bleeding-finale-1209:aftermath"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-finale-1209:completion",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "07B — Third pulse: the ritual completes",
      "subtitle": "Run only at the third full-cycle boundary with shared HP above zero.",
      "kind": "endings",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b80",
          "kind": "readAloud",
          "paragraphs": [
            "The sap reaches the tops of the three keystones. The shards ring together, one note, held.",
            "The red light in the floor goes white. The root splits along every black crack at once. Dust rises from the channels, falls, and rises along the same path again."
          ]
        },
        {
          "id": "bleeding-finale-1209:b81",
          "kind": "gmAlert",
          "text": "Set Rounds remaining to 0 and mark COMPLETED, not disrupted. Tonight’s local working succeeds; the campaign does not instantly end and all of Tamriel is not erased in this room. Breaking anchors afterward cannot undo the pulse that already occurred. No invented completion-damage blast, automatic deaths or inevitable defeat of every survivor."
        },
        {
          "id": "bleeding-finale-1209:b88",
          "kind": "choices",
          "prompt": "Gaelen at the release",
          "options": [
            {
              "id": "bleeding-finale-1209:o85",
              "label": "Alive and present",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b82",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Gaelen takes his hand off the anchor. Fire rises around him from the floor."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b83",
                  "kind": "stop",
                  "text": "Give any eligible actual response before completing his departure. Do not use this sentence as immunity to a counter already established at the table."
                },
                {
                  "id": "bleeding-finale-1209:b84",
                  "kind": "gmNote",
                  "text": "With no effective counter, the fire drops and he is gone. If prevented, keep him present and resolve his actual fate. His capture or death does not undo an already-completed pulse."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o87",
              "label": "Dead, captured or already absent",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b86",
                  "kind": "gmNote",
                  "text": "Completion occurs through the array; do not resurrect or teleport him. A captured Gaelen remains captured unless he actually escapes."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b89",
          "kind": "readAloud",
          "paragraphs": [
            "The white light runs up the split root and out of sight. Along the open channels, the black stain spreads beyond the grooves into the surrounding stone."
          ]
        },
        {
          "id": "bleeding-finale-1209:b90",
          "kind": "list",
          "title": "GM — exact consequence scope",
          "items": [
            "The Throat’s corruption has advanced instead of being staunched. End the encounter’s weather-action roller at this release; retain all actual aging, wounds and conditions. Do not invent a second completion clock to keep the same fight going.",
            "The wider Unmaking accelerates. High Hrothgar’s Way of the Voice/sanctuary victory is not awarded. The Greybeards’ immediate condition must be discovered, not declared “all dead” from this room.",
            "Saijah’s mountain-linked distress worsens unless her chosen Hircine trade already silenced that channel. Describe pain, not new numerical penalties or involuntary belief. Eldergleam remains threatened.",
            "No success-only altar dedication, AP reward or automatic loot. Already-earned evidence, Varon’s permanent cure and Nora’s working remain theirs. GEAR does not lose stored observations because the ritual won."
          ]
        },
        {
          "id": "bleeding-finale-1209:b91",
          "kind": "stop",
          "text": "Return to the actual combatants. Does Jasper keep fighting, stop, or leave? Ask his player. Do the Lanterns retreat, attempt capture, or continue fighting? Do not move any PC for them."
        },
        {
          "id": "bleeding-finale-1209:b92",
          "kind": "gmNote",
          "text": "Extraction remains the known stair to the bronze doors. Use actual movement, carried wounded and opponents’ choices. No new falling ceiling or locked door is authored here. If the party chooses to inspect the upper monastery, play that investigation later; this room gives no omniscient death report."
        },
        {
          "id": "bleeding-finale-1209:b93",
          "kind": "exit",
          "description": "Withdrawal / wounded extraction",
          "targetSceneId": "bleeding-finale-1209:withdrawal"
        },
        {
          "id": "bleeding-finale-1209:b94",
          "kind": "exit",
          "description": "When immediate danger has ended, care and next choices",
          "targetSceneId": "bleeding-finale-1209:aftermath"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-finale-1209:withdrawal",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "08 — Retreat, truce or party down",
      "subtitle": "A real exit and real rescues. Neither a forced win nor a surprise TPK.",
      "kind": "endings",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b95",
          "kind": "readAloud",
          "paragraphs": [
            "The stairs behind you lead back toward the bronze doors."
          ]
        },
        {
          "id": "bleeding-finale-1209:b108",
          "kind": "choices",
          "prompt": "What is happening now?",
          "options": [
            {
              "id": "bleeding-finale-1209:o98",
              "label": "They leave while the array is still active",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b96",
                  "kind": "gmNote",
                  "text": "Use actual movement and transport of wounded along the known stair. Keep the three-cycle clock at its existing remainder; do not reset it because the camera moves. Jasper chooses actual pursuit; Gaelen does not chase. No free movement for either side. If an ally stays to attack the array, resolve that action before the relevant end pulse."
                },
                {
                  "id": "bleeding-finale-1209:b97",
                  "kind": "exit",
                  "description": "At the third pulse with pool above zero",
                  "targetSceneId": "bleeding-finale-1209:completion"
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o101",
              "label": "They leave after completion or shutdown",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b99",
                  "kind": "gmNote",
                  "text": "The ritual outcome is already settled. Continue any real pursuit and outstanding harmful effect, then let them reach Esbern if they actually do. Stable travel does not require replaying every empty stair as combat. No automatic heal on arrival."
                },
                {
                  "id": "bleeding-finale-1209:b100",
                  "kind": "exit",
                  "description": "Safe enough to speak and treat wounds",
                  "targetSceneId": "bleeding-finale-1209:aftermath"
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o104",
              "label": "Some are down and others can still act",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b102",
                  "kind": "gmNote",
                  "text": "Name the actual downed characters and surviving rescuers. Ask for actions: healing they actually possess, potion at reach, carrying or dragging, real surrender terms. Do not erase an ally’s opportunity for a speech. The active clock still uses scheduled turn opportunities, including incapacitated slots."
                },
                {
                  "id": "bleeding-finale-1209:b103",
                  "kind": "exit",
                  "description": "Use the live ledger",
                  "targetSceneId": "bleeding-finale-1209:combat"
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o107",
              "label": "Nobody on the party side can act",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b105",
                  "kind": "gmNote",
                  "text": "Check surviving companions and actual established rescue powers first; do not forget NPCs. Jasper’s player chooses whether to stop attacking. Gaelen offers freely given help if alive, physically present and capable; he has no invented mass resurrection. If all real rescue is impossible, honor actual deaths and end at that state. Do not label unconscious PCs dead or conjure a reset."
                },
                {
                  "id": "bleeding-finale-1209:b106",
                  "kind": "exit",
                  "description": "Record the actual result",
                  "targetSceneId": "bleeding-finale-1209:close"
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b109",
          "kind": "exit",
          "description": "Live clock if still active",
          "targetSceneId": "bleeding-finale-1209:combat"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-finale-1209:aftermath",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "09 — After danger: give them room",
      "subtitle": "Use the outcome they earned. Then Varon, Nora, evidence and the road.",
      "kind": "resolution",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b110",
          "kind": "gmNote",
          "text": "Read the appropriate opening below, never both. Do not imply the Lanterns won if the ritual completed. Companion interactions do not reverse the outcome."
        },
        {
          "id": "bleeding-finale-1209:b115",
          "kind": "choices",
          "prompt": "Actual ritual result",
          "options": [
            {
              "id": "bleeding-finale-1209:o112",
              "label": "Array shut down",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b111",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The channels hold a dull red trace between the broken fragments. The floor has stopped vibrating. Beyond the chamber, the bronze doors stand where you left them."
                  ]
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o114",
              "label": "Ritual completed / they withdrew",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b113",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Beyond the chamber, the bronze doors stand where you left them. Red light shows along the stair behind you."
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b116",
          "kind": "stop",
          "text": "Name each survivor’s visible condition using their actual sheets. Ask: What does everyone do now? Let the party treat wounds, gather people, talk, leave or inspect. Do not begin an NPC-to-NPC cutscene while players wait."
        },
        {
          "id": "bleeding-finale-1209:b320",
          "kind": "gmAlert",
          "text": "COMPANION SCENES: settled loyalty does not mean these beats are spent. Give the players the visible openings below; no correct-question gate. Follow their responses rather than reading all scenes as NPC-only cutscenes."
        },
        {
          "id": "bleeding-finale-1209:b321",
          "kind": "spoken",
          "speaker": "MILA",
          "line": "Did you see? I made fire."
        },
        {
          "id": "bleeding-finale-1209:b322",
          "kind": "gmNote",
          "text": "If she is present and able to speak, direct that opening to her actual teacher/nearby PC now; continue on 09B without repeating it. Other openings are below and on their own pages. Immediate danger always comes first."
        },
        {
          "id": "bleeding-finale-1209:b323",
          "kind": "exit",
          "description": "Bjorn — the promise to Mable and his changed body",
          "targetSceneId": "bleeding-finale-1209:bjorn"
        },
        {
          "id": "bleeding-finale-1209:b324",
          "kind": "exit",
          "description": "Mila — recognize her fire spell and help with her hands",
          "targetSceneId": "bleeding-finale-1209:mila"
        },
        {
          "id": "bleeding-finale-1209:b325",
          "kind": "exit",
          "description": "Ylva — practical help and company with Alfonso",
          "targetSceneId": "bleeding-finale-1209:ylva"
        },
        {
          "id": "bleeding-finale-1209:b326",
          "kind": "exit",
          "description": "Varon — first freedom-of-form experiment",
          "targetSceneId": "bleeding-finale-1209:varon-reveal"
        },
        {
          "id": "bleeding-finale-1209:b117",
          "kind": "card",
          "title": "Care and logistics that cannot disappear",
          "items": [
            "Use real healing, potions and rest rules; no automatic full recovery. Varon can suffer new ordinary injuries despite the cure. Jasper’s corpse/captive/survivor is whatever play produced.",
            "Nora has just cried through the contact. Ask Orion/Saijah/Alfonso whether they sit with her, look at the sheet or need space. Do not assign their feelings. Varon’s decision needs a present conversation, not a hidden affection check.",
            "If Bjorn needs help, bring that need to a player: Mable’s preserved remains and Balthazar are still in the upper den, and burial in the marsh remains promised. Do not leave them behind when selecting the next road.",
            "Mila and Ylva stay with the company under the established ruling. Do not manufacture defections to repeat the companion argument. Wounds and practical requests can still need attention.",
            "Actual intact scan/released scan/sample remain obtainable only where physically possible. Give GEAR a chance to take a released reading after shutdown. Keep partial evidence when the full set is impossible."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:b118",
          "kind": "exit",
          "description": "Varon — stay or go",
          "targetSceneId": "bleeding-finale-1209:varon"
        },
        {
          "id": "bleeding-finale-1209:b119",
          "kind": "exit",
          "description": "Nora — the living next step",
          "targetSceneId": "bleeding-finale-1209:nora"
        },
        {
          "id": "bleeding-finale-1209:b120",
          "kind": "exit",
          "description": "GEAR — evidence and earned route",
          "targetSceneId": "bleeding-finale-1209:gear-reward"
        },
        {
          "id": "bleeding-finale-1209:b121",
          "kind": "exit",
          "description": "Successful disruption only: Saijah’s altar",
          "targetSceneId": "bleeding-finale-1209:altar"
        },
        {
          "id": "bleeding-finale-1209:b122",
          "kind": "exit",
          "description": "Successful disruption only: Greybeards",
          "targetSceneId": "bleeding-finale-1209:greybeards"
        },
        {
          "id": "bleeding-finale-1209:b123",
          "kind": "exit",
          "description": "Return to Esbern and choose the road",
          "targetSceneId": "bleeding-finale-1209:close"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-finale-1209:bjorn",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "09A — Bjorn: help me take her home",
      "subtitle": "The promise after Mable’s death; his changed body and the people still beside him.",
      "kind": "conversation",
      "type": "social",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b184",
          "kind": "gmAlert",
          "text": "AFTER IMMEDIATE DANGER. Use only surviving, conscious participants at their actual locations. If someone needs emergency care, resolve it first. On completion/retreat, stage this at the first safe pause, not beside active enemies. No loyalty rerolls, compulsory romance, resource refill or forced PC actions."
        },
        {
          "id": "bleeding-finale-1209:b185",
          "kind": "gmNote",
          "text": "Begin with the nearby PC. If Mila is beside Bjorn, use the hands beat; otherwise he asks for that PC’s company and goes to her only when actual movement permits. Ismara is currently fronting; do not automatically call her Davinia or switch the PC’s driver."
        },
        {
          "id": "bleeding-finale-1209:b186",
          "kind": "readAloud",
          "paragraphs": [
            "Bjorn sets his borrowed weapon down within reach. He opens his hands and looks at the palms. Then he looks toward the stairs."
          ]
        },
        {
          "id": "bleeding-finale-1209:b187",
          "kind": "spoken",
          "speaker": "BJORN",
          "line": "Will you come with me? I need to go back up to Mable."
        },
        {
          "id": "bleeding-finale-1209:b188",
          "kind": "stop",
          "text": "Give the PC the answer. Let them ask about him, offer company, collect the others or explain an immediate danger. Do not move the party upstairs yet."
        },
        {
          "id": "bleeding-finale-1209:b205",
          "kind": "choices",
          "prompt": "How the PC takes it",
          "options": [
            {
              "id": "bleeding-finale-1209:o191",
              "label": "They agree to go with him / help with Mable",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b189",
                  "kind": "spoken",
                  "speaker": "BJORN",
                  "line": "Thank you. We’ll need Balthazar."
                },
                {
                  "id": "bleeding-finale-1209:b190",
                  "kind": "gmNote",
                  "text": "Account for the group and actual wounded before moving. At the upper den, run the preserved-remains beat below. This is following through on the promise, not another vote on whether he stays."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o195",
              "label": "Someone still needs rescuing or the exit is unsafe",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b192",
                  "kind": "spoken",
                  "speaker": "BJORN",
                  "line": "All right. Who needs carrying?"
                },
                {
                  "id": "bleeding-finale-1209:b193",
                  "kind": "stop",
                  "text": "Let the player name the actual need. Use his available actions and strength normally. His agreement to help does not erase Mable or grant instant extraction."
                },
                {
                  "id": "bleeding-finale-1209:b194",
                  "kind": "gmNote",
                  "text": "Return to his request once the rescue is safe. He is not abandoning the company or demanding that a wounded person be left behind."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o201",
              "label": "They ask about fighting again / his younger body",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b196",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Bjorn turns one hand over. His fingers close, then open again."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b197",
                  "kind": "spoken",
                  "speaker": "BJORN",
                  "line": "I remembered how to do all of it."
                },
                {
                  "id": "bleeding-finale-1209:b198",
                  "kind": "stop",
                  "text": "Let the PC answer. He is talking about fighting, not confirming a Dragonborn identity. If asked what he wants now, use the next line."
                },
                {
                  "id": "bleeding-finale-1209:b199",
                  "kind": "spoken",
                  "speaker": "BJORN",
                  "line": "I want to drive the cart again."
                },
                {
                  "id": "bleeding-finale-1209:b200",
                  "kind": "gmNote",
                  "text": "Hear reassurance or a practical offer. Do not explain his rejuvenation, disclose his wife’s identity or turn this into a new refusal to protect the company."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o204",
              "label": "They offer another vague promise / want to hurry past him",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b202",
                  "kind": "spoken",
                  "speaker": "BJORN",
                  "line": "Before we leave. Please help me get her ready."
                },
                {
                  "id": "bleeding-finale-1209:b203",
                  "kind": "stop",
                  "text": "Ask for the practical arrangement: who accompanies him, who preserves the remains and who gets Balthazar? Do not make this another persuasion roll or silently resolve it off-screen."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b206",
          "kind": "card",
          "title": "When Mila is beside him — aim the question at a PC",
          "items": [
            "Existing beat: Bjorn takes Mila’s hands and turns them over to examine her fingers. If they are still burned he asks the nearby PC for help; if already healed, acknowledge that care instead of recreating wounds.",
            "Use the separate Mila page for her response and the player’s participation. Do not perform a long Bjorn–Mila conversation to yourself."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:b214",
          "kind": "choices",
          "prompt": "When they actually reach the upper den",
          "options": [
            {
              "id": "bleeding-finale-1209:o211",
              "label": "Mable’s remains are still in the preserved container",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b207",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Mable’s name shows through the ice around her remains. Bjorn kneels beside the container and rests his hand against it."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b208",
                  "kind": "spoken",
                  "speaker": "BJORN",
                  "line": "Will it hold for the journey?"
                },
                {
                  "id": "bleeding-finale-1209:b209",
                  "kind": "stop",
                  "text": "Address the player who made or is maintaining the preservation. Let them inspect it and answer. No decay surprise, new preservation cost or magical expiry is added here."
                },
                {
                  "id": "bleeding-finale-1209:b210",
                  "kind": "gmNote",
                  "text": "They choose who carries/loads the actual container and leads Balthazar. Do not automatically narrate a PC doing it. Record the burial commitment and chosen route; the funeral itself belongs at the place they reach."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o213",
              "label": "The party has already moved or reworked the container",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b212",
                  "kind": "gmNote",
                  "text": "Describe its actual location and condition, then use Bjorn’s question there. Do not duplicate the remains or recreate an old container. If they have provided different effective preservation, honor it."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b215",
          "kind": "exit",
          "description": "Mila — the hands and her first fire spell",
          "targetSceneId": "bleeding-finale-1209:mila"
        },
        {
          "id": "bleeding-finale-1209:b216",
          "kind": "exit",
          "description": "Return to the company",
          "targetSceneId": "bleeding-finale-1209:aftermath"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-finale-1209:mila",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "09B — Mila: did you see?",
      "subtitle": "Recognize what she did; let a player offer care and the next lesson.",
      "kind": "conversation",
      "type": "social",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b217",
          "kind": "gmAlert",
          "text": "AFTER IMMEDIATE DANGER. Use only surviving, conscious participants at their actual locations. If someone needs emergency care, resolve it first. On completion/retreat, stage this at the first safe pause, not beside active enemies. No loyalty rerolls, compulsory romance, resource refill or forced PC actions."
        },
        {
          "id": "bleeding-finale-1209:b218",
          "kind": "gmNote",
          "text": "She is physically/adolescence-aged by the mountain, with limited education and experience. Do not restore the obsolete eight-year-old/1HP template, baby-talk her, or erase her successful fire spell. Stage with Alfonso, the actual current Ismara/Davinia driver, or another PC who is present."
        },
        {
          "id": "bleeding-finale-1209:b219",
          "kind": "readAloud",
          "paragraphs": [
            "Mila holds her hands out, palms upward. She bends her fingers, then looks up at you."
          ]
        },
        {
          "id": "bleeding-finale-1209:b220",
          "kind": "spoken",
          "speaker": "MILA",
          "line": "Did you see? I made fire."
        },
        {
          "id": "bleeding-finale-1209:b221",
          "kind": "stop",
          "text": "Give the addressed player the next words. Let them recognize her success, ask what she did, inspect her hands or offer help. She is not required to earn her place by being useful."
        },
        {
          "id": "bleeding-finale-1209:b230",
          "kind": "choices",
          "prompt": "Use her actual condition",
          "options": [
            {
              "id": "bleeding-finale-1209:o226",
              "label": "Her fingers still have the burns from the cast",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b222",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The skin across her fingers is reddened where the flame caught her."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b223",
                  "kind": "spoken",
                  "speaker": "MILA",
                  "line": "Can you show me how to keep it off my hands?"
                },
                {
                  "id": "bleeding-finale-1209:b224",
                  "kind": "gmNote",
                  "text": "If Bjorn is already with her, he turns her hands over and asks the PC, “Can you look at these?” Then stop for the player; no NPC-only treatment scene."
                },
                {
                  "id": "bleeding-finale-1209:b225",
                  "kind": "stop",
                  "text": "Let the PC decide how to help. Use an actual healing ability, potion or practical treatment with its real cost. No automatic HP loss for superficial marks and no automatic heal because someone says something kind."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o229",
              "label": "Her hands were already treated / the marks have healed",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b227",
                  "kind": "spoken",
                  "speaker": "MILA",
                  "line": "Can you show me how to keep it off my hands next time?"
                },
                {
                  "id": "bleeding-finale-1209:b228",
                  "kind": "gmNote",
                  "text": "Name the actual prior treatment if known. Do not inflict the burn again or require another potion to let the conversation proceed."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b245",
          "kind": "choices",
          "prompt": "How she takes the player’s response",
          "options": [
            {
              "id": "bleeding-finale-1209:o236",
              "label": "They praise her / offer to teach",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b231",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Mila spreads her fingers and holds them the way she did for the spell."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b232",
                  "kind": "spoken",
                  "speaker": "MILA",
                  "line": "Like this?"
                },
                {
                  "id": "bleeding-finale-1209:b233",
                  "kind": "stop",
                  "text": "Let the player demonstrate or explain. This is a lesson they conduct, not a conclusion the GM puts in their mouth."
                },
                {
                  "id": "bleeding-finale-1209:b234",
                  "kind": "spoken",
                  "speaker": "MILA",
                  "line": "Will you practice with me when we get outside?"
                },
                {
                  "id": "bleeding-finale-1209:b235",
                  "kind": "gmNote",
                  "text": "Record the actual offer and mentor. This short exchange awards no automatic spell, rank, FP or completed downtime session. Existing recorded mentorship remains; do not reset it."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o240",
              "label": "They are frightened for her / ask her to stop casting for now",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b237",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Mila lowers her hands."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b238",
                  "kind": "spoken",
                  "speaker": "MILA",
                  "line": "When can we try again?"
                },
                {
                  "id": "bleeding-finale-1209:b239",
                  "kind": "stop",
                  "text": "Let the player offer a safer place, supervision or another task. She can be disappointed and still listen. A safety boundary does not mean they rejected her accomplishment."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o244",
              "label": "They dismiss her or immediately turn away",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b241",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Mila closes her hands and looks down at them."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b242",
                  "kind": "spoken",
                  "speaker": "MILA",
                  "line": "Can you look later?"
                },
                {
                  "id": "bleeding-finale-1209:b243",
                  "kind": "gmNote",
                  "text": "Leave the offer available. No forced guilt, threatened expulsion, automatic departure or punishment damage. If they return later, she still has the same question."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b246",
          "kind": "gmNote",
          "text": "If she asks about the proposed new world while Gaelen is still genuinely available, her existing questions are “Do we remember?” and “Who takes care of us?” Address the nearby PC first and hear their answer. Do not replay an already-answered question or invent a promise from Gaelen; he cannot guarantee separate selves or memories."
        },
        {
          "id": "bleeding-finale-1209:b247",
          "kind": "exit",
          "description": "Bjorn and the promise to Mable",
          "targetSceneId": "bleeding-finale-1209:bjorn"
        },
        {
          "id": "bleeding-finale-1209:b248",
          "kind": "exit",
          "description": "Return to the company",
          "targetSceneId": "bleeding-finale-1209:aftermath"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-finale-1209:ylva",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "09C — Ylva: company after the fight",
      "subtitle": "Her acceptance of Alfonso continues through practical help and a real conversation.",
      "kind": "conversation",
      "type": "social",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b249",
          "kind": "gmAlert",
          "text": "AFTER IMMEDIATE DANGER. Use only surviving, conscious participants at their actual locations. If someone needs emergency care, resolve it first. On completion/retreat, stage this at the first safe pause, not beside active enemies. No loyalty rerolls, compulsory romance, resource refill or forced PC actions."
        },
        {
          "id": "bleeding-finale-1209:b250",
          "kind": "gmNote",
          "text": "Use Alfonso’s actual form. Her dakhma conversation and acceptance already happened; this is the follow-through. Her tension with Saijah remains. Do not force reconciliation, romance, a new loyalty test or the later Hircine/Alpha reckoning."
        },
        {
          "id": "bleeding-finale-1209:b262",
          "kind": "choices",
          "prompt": "Their actual bodies — read one opening",
          "options": [
            {
              "id": "bleeding-finale-1209:o254",
              "label": "Ylva can speak normally; Alfonso is assembled",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b251",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Ylva comes over to Alfonso. She looks him up and down, then holds out a hand."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b252",
                  "kind": "spoken",
                  "speaker": "YLVA",
                  "line": "Come sit with me."
                },
                {
                  "id": "bleeding-finale-1209:b253",
                  "kind": "stop",
                  "text": "Alfonso decides whether he takes her hand or joins her. Do not narrate his movement or affection."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o258",
              "label": "Ylva can speak normally; Alfonso is still scattered",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b255",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Ylva comes to the scattered obsidian and crouches beside it."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b256",
                  "kind": "spoken",
                  "speaker": "YLVA",
                  "line": "Do you need a hand?"
                },
                {
                  "id": "bleeding-finale-1209:b257",
                  "kind": "stop",
                  "text": "Alfonso chooses how to answer or reform. Reform is his existing Minor Action if initiative still matters. Gathering pieces does not automatically heal him or perform his action."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o261",
              "label": "She is still a wolf and speech in that form is not established",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b259",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The red-and-gold wolf comes to Alfonso and lowers her head beside him. She settles onto the stone and looks up at him."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b260",
                  "kind": "stop",
                  "text": "Give Alfonso the next action. Use gestures and her response to his approach; do not grant a new speaking ability. The spoken branches below wait until she actually returns to a form in which she can talk. She need not transform just to complete a checklist."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b278",
          "kind": "choices",
          "prompt": "Once they can talk — follow what Alfonso actually brings up",
          "options": [
            {
              "id": "bleeding-finale-1209:o266",
              "label": "He joins her / accepts the help",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b263",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Ylva shifts over and pats the stone beside her."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b264",
                  "kind": "spoken",
                  "speaker": "YLVA",
                  "line": "There. Stay a minute."
                },
                {
                  "id": "bleeding-finale-1209:b265",
                  "kind": "stop",
                  "text": "Let Alfonso choose the topic. She wants his company. No compulsory kiss or assumption that accepting a seat is agreeing to sex."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o270",
              "label": "He asks why she stayed / brings up Gaelen’s offer",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b267",
                  "kind": "spoken",
                  "speaker": "YLVA",
                  "line": "I like you as you are."
                },
                {
                  "id": "bleeding-finale-1209:b268",
                  "kind": "stop",
                  "text": "Let Alfonso answer. Her acceptance is genuine. Do not cap it with a lecture on what the player should have learned."
                },
                {
                  "id": "bleeding-finale-1209:b269",
                  "kind": "gmNote",
                  "text": "If he asks about Jorrvaskr, she can honestly say she was cast out for enjoying the beast blood; the Companions still exist. If he asks about the dakhma, use what the player remembers and her existing wolf/meat and rot/bone kinship, rather than replaying their whole reconciliation."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o274",
              "label": "He asks about Saijah / Hircine",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b271",
                  "kind": "spoken",
                  "speaker": "YLVA",
                  "line": "He came to speak to her. After all these years."
                },
                {
                  "id": "bleeding-finale-1209:b272",
                  "kind": "stop",
                  "text": "Give Alfonso room. She can describe the doorway encounter she witnessed, but knows neither Saijah’s unspoken thoughts nor a private divine conversation beyond what was disclosed."
                },
                {
                  "id": "bleeding-finale-1209:b273",
                  "kind": "gmNote",
                  "text": "Hear what he offers without turning the scene into an automatic apology to Saijah. No new divine offer, blood rite, loss of wolf form or completed crisis of faith happens here."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o277",
              "label": "He wants space / needs to help someone else",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b275",
                  "kind": "spoken",
                  "speaker": "YLVA",
                  "line": "All right. Come find me after."
                },
                {
                  "id": "bleeding-finale-1209:b276",
                  "kind": "gmNote",
                  "text": "She lets him go. Her acceptance remains. Use any later meeting he initiates; do not seize his body, follow him through every conversation or punish the refusal."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b279",
          "kind": "exit",
          "description": "Return to the company",
          "targetSceneId": "bleeding-finale-1209:aftermath"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-finale-1209:varon-reveal",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "09D — Varon: the first change",
      "subtitle": "Show the new freedom of form before deciding whether he stays. Cure already complete.",
      "kind": "conversation",
      "type": "social",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b280",
          "kind": "gmAlert",
          "text": "AFTER IMMEDIATE DANGER. Use only surviving, conscious participants at their actual locations. If someone needs emergency care, resolve it first. On completion/retreat, stage this at the first safe pause, not beside active enemies. No loyalty rerolls, compulsory romance, resource refill or forced PC actions."
        },
        {
          "id": "bleeding-finale-1209:b281",
          "kind": "gmNote",
          "text": "Use with Saijah or Alfonso present. If dead/incapacitated, postpone; no resurrection or automatic demonstration. The missed movement benefit is announced in the address/pickup: on his next legal turn use THREE TOTAL Minors, modified by actual conditions/Tempo. No new attack, teleport or automatic rescue is granted to demonstrate it."
        },
        {
          "id": "bleeding-finale-1209:b282",
          "kind": "readAloud",
          "paragraphs": [
            "Varon passes a finger along the skin behind his ear. He follows it up to the rounded tip and holds it there. Then he looks toward you."
          ]
        },
        {
          "id": "bleeding-finale-1209:b283",
          "kind": "spoken",
          "speaker": "VARON",
          "line": "Will you watch for a moment? Tell me if you see it move."
        },
        {
          "id": "bleeding-finale-1209:b284",
          "kind": "stop",
          "text": "Give the addressed PC the floor. They may inspect, ask what he is trying, offer help, decline or ask him to wait. This is his first experiment, not the cure repeated."
        },
        {
          "id": "bleeding-finale-1209:b317",
          "kind": "choices",
          "prompt": "What they do",
          "options": [
            {
              "id": "bleeding-finale-1209:o309",
              "label": "They watch / he makes the first attempt",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b285",
                  "kind": "card",
                  "title": "FIRST PRACTICE — execute here",
                  "items": [
                    "Stage 0 practice: ONE Standard Magic roll against Varon’s OWN current Magic score, only after fighting. One qualifying study session per in-fiction day. Check whether today’s session has already happened before recording another.",
                    "Below score: success. Equal: success with complication. Natural1: critical success, still only one practice credit, not instant mastery. Above score: failed practice, no lost prior credit or pain return. Natural20: harmless temporary cosmetic mismatch, no injury.",
                    "Three successful daily sessions earn Stage1 local control. This experiment is at most the first success. It does not grant full disguises, voice copying, racial abilities, new stats, healing, extra limbs or a new body-size envelope."
                  ],
                  "open": false
                },
                {
                  "id": "bleeding-finale-1209:b308",
                  "kind": "choices",
                  "prompt": "Read only the rolled result",
                  "options": [
                    {
                      "id": "bleeding-finale-1209:o291",
                      "label": "Success / natural1",
                      "blocks": [
                        {
                          "id": "bleeding-finale-1209:b286",
                          "kind": "readAloud",
                          "paragraphs": [
                            "The tip of Varon’s ear rises beneath his finger. The rounded edge stretches into a point. He takes his hand away. The point holds.",
                            "He touches it again. The edge draws back into the rounded shape."
                          ]
                        },
                        {
                          "id": "bleeding-finale-1209:b287",
                          "kind": "spoken",
                          "speaker": "VARON",
                          "line": "Did you see that?"
                        },
                        {
                          "id": "bleeding-finale-1209:b288",
                          "kind": "stop",
                          "text": "Let the player inspect or react. They saw physical tissue change, not a disguise being peeled away."
                        },
                        {
                          "id": "bleeding-finale-1209:b289",
                          "kind": "spoken",
                          "speaker": "VARON",
                          "line": "I want to try it again tomorrow."
                        },
                        {
                          "id": "bleeding-finale-1209:b290",
                          "kind": "gmNote",
                          "text": "Record one successful daily practice at most. Critical success makes the movement steadier; it does not skip the learning track."
                        }
                      ]
                    },
                    {
                      "id": "bleeding-finale-1209:o296",
                      "label": "Equal score — success with complication",
                      "blocks": [
                        {
                          "id": "bleeding-finale-1209:b292",
                          "kind": "readAloud",
                          "paragraphs": [
                            "The tip of Varon’s ear stretches into a point. He touches it again and the point rounds off. A narrow streak of hair above it has changed color."
                          ]
                        },
                        {
                          "id": "bleeding-finale-1209:b293",
                          "kind": "spoken",
                          "speaker": "VARON",
                          "line": "Did my hair do that too?"
                        },
                        {
                          "id": "bleeding-finale-1209:b294",
                          "kind": "stop",
                          "text": "Let the PC respond. The extra hair streak is a harmless visible complication, not a new injury or permanent curse."
                        },
                        {
                          "id": "bleeding-finale-1209:b295",
                          "kind": "gmNote",
                          "text": "Record the one practice success. The incidental color change fades before the next rest; no mechanical bonus, penalty or second practice credit."
                        }
                      ]
                    },
                    {
                      "id": "bleeding-finale-1209:o302",
                      "label": "Failure",
                      "blocks": [
                        {
                          "id": "bleeding-finale-1209:b297",
                          "kind": "readAloud",
                          "paragraphs": [
                            "Varon keeps his finger against his ear. He lowers his hand, then feels along the edge again."
                          ]
                        },
                        {
                          "id": "bleeding-finale-1209:b298",
                          "kind": "spoken",
                          "speaker": "VARON",
                          "line": "I can’t make it do it yet."
                        },
                        {
                          "id": "bleeding-finale-1209:b299",
                          "kind": "stop",
                          "text": "Let the player offer study or company. He can explain Gaelen’s promise of learning to change, but do not claim this failed attempt demonstrated mastered shapeshifting."
                        },
                        {
                          "id": "bleeding-finale-1209:b300",
                          "kind": "spoken",
                          "speaker": "VARON",
                          "line": "Will you try this with me again tomorrow?"
                        },
                        {
                          "id": "bleeding-finale-1209:b301",
                          "kind": "gmNote",
                          "text": "Today’s attempt is spent. Preserve all earlier successes and the permanent cure. No repeated rolls to force tonight’s reveal."
                        }
                      ]
                    },
                    {
                      "id": "bleeding-finale-1209:o307",
                      "label": "Natural20 — harmless mismatch",
                      "blocks": [
                        {
                          "id": "bleeding-finale-1209:b303",
                          "kind": "readAloud",
                          "paragraphs": [
                            "A small patch of hair above Varon’s ear turns pale. He touches the patch, then looks at his fingers."
                          ]
                        },
                        {
                          "id": "bleeding-finale-1209:b304",
                          "kind": "spoken",
                          "speaker": "VARON",
                          "line": "That was supposed to be my ear."
                        },
                        {
                          "id": "bleeding-finale-1209:b305",
                          "kind": "stop",
                          "text": "Give the player the reaction. Play his surprise plainly, not as a slapstick transformation or a renewed agony scene."
                        },
                        {
                          "id": "bleeding-finale-1209:b306",
                          "kind": "gmNote",
                          "text": "No success credit. The cosmetic mismatch fades before the next rest. The cure and three-Minor benefit remain; no injury, racial shift or loss of control over his whole body."
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o313",
              "label": "They ask what Gaelen changed / fear a hidden price",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b310",
                  "kind": "spoken",
                  "speaker": "VARON",
                  "line": "He said I could learn to change it myself. I want to find out how."
                },
                {
                  "id": "bleeding-finale-1209:b311",
                  "kind": "stop",
                  "text": "Let the player ask, examine or propose work. Do not automatically perform an experiment for them."
                },
                {
                  "id": "bleeding-finale-1209:b312",
                  "kind": "gmNote",
                  "text": "Give the actual terms in GM language if needed: his current Breton body is coherent anatomy; the old surgery damage is gone; learning to alter it does not change his memories, identity or allegiance. No upkeep ties the cure to Gaelen. Ordinary injury still needs ordinary treatment. No free racial package or HP/FP refill."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o316",
              "label": "They ask to wait / cannot spare the attention now",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b314",
                  "kind": "spoken",
                  "speaker": "VARON",
                  "line": "All right. When we stop, then?"
                },
                {
                  "id": "bleeding-finale-1209:b315",
                  "kind": "gmNote",
                  "text": "Record the concrete invitation or leave it open. No resentment score, failed cure or automatic departure for postponing a safe experiment. If he practices alone later, record only what actually happens."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b318",
          "kind": "exit",
          "description": "Varon — what he wants to do next",
          "targetSceneId": "bleeding-finale-1209:varon"
        },
        {
          "id": "bleeding-finale-1209:b319",
          "kind": "exit",
          "description": "Return to the company",
          "targetSceneId": "bleeding-finale-1209:aftermath"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-finale-1209:varon",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "10 — Varon chooses what comes next",
      "subtitle": "His cure is settled. His future still belongs to him.",
      "kind": "conversation",
      "type": "social",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b124",
          "kind": "readAloud",
          "paragraphs": [
            "Varon flexes his hand again. His thumb passes over the smooth skin behind his ear."
          ]
        },
        {
          "id": "bleeding-finale-1209:b125",
          "kind": "spoken",
          "speaker": "VARON",
          "line": "It still doesn’t hurt."
        },
        {
          "id": "bleeding-finale-1209:b126",
          "kind": "stop",
          "text": "Address Saijah or Alfonso, whichever is actually with him. Give them the floor. He can appreciate Gaelen and still oppose the ritual or stay with the Lanterns."
        },
        {
          "id": "bleeding-finale-1209:b327",
          "kind": "exit",
          "description": "First, if they have time: show his first small change",
          "targetSceneId": "bleeding-finale-1209:varon-reveal"
        },
        {
          "id": "bleeding-finale-1209:b127",
          "kind": "card",
          "title": "Decide from actual treatment of him",
          "items": [
            "Permanent and unconditional cure; three TOTAL Minors per ordinary turn; no allegiance, racial package or refill. Free Form remains Stage 0. Their respect for his choice and concrete support determine whether he stays, not the GM’s demand that they praise Gaelen.",
            "If they offer to travel, learn or help with his obligations, hear actual promises and scope. If he chooses to leave, give them an actual chance to answer before resolving departure. No single hidden loyalty TN, automatic Dawn recruitment or reversion to pain."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:b145",
          "kind": "choices",
          "prompt": "Run only his actual choice",
          "options": [
            {
              "id": "bleeding-finale-1209:o132",
              "label": "He stays",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b128",
                  "kind": "spoken",
                  "speaker": "VARON",
                  "line": "I want to stay with you."
                },
                {
                  "id": "bleeding-finale-1209:b129",
                  "kind": "stop",
                  "text": "Hear the PC he addresses. If they ask him to deny the cure or condemn all Gaelen’s ideas, he can disagree without leaving automatically."
                },
                {
                  "id": "bleeding-finale-1209:b130",
                  "kind": "spoken",
                  "speaker": "VARON",
                  "line": "He helped me. I’m going to remember that."
                },
                {
                  "id": "bleeding-finale-1209:b131",
                  "kind": "gmNote",
                  "text": "Use the second line only if that subject is actually raised. Let future practical use of his new body carry his continuing interest. Do not turn him into a recurring philosophical lecture."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o142",
              "label": "He chooses Valenwood",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b133",
                  "kind": "spoken",
                  "speaker": "VARON",
                  "line": "I’m going to Valenwood. I want to see where I come from."
                },
                {
                  "id": "bleeding-finale-1209:b134",
                  "kind": "stop",
                  "text": "Let the addressed PC respond. Hear a concrete invitation before finalizing departure. Friendship and departure can coexist."
                },
                {
                  "id": "bleeding-finale-1209:b135",
                  "kind": "gmNote",
                  "text": "When he can speak privately with Orion, deliver the following warning. This is the planned present development, not a retroactively discovered letter."
                },
                {
                  "id": "bleeding-finale-1209:b136",
                  "kind": "spoken",
                  "speaker": "VARON",
                  "line": "Finish Hroki’s contract. The Brotherhood is discussing a contract on you. Grelod drew attention, and you’ve kept them waiting. You can still put this right. Be careful."
                },
                {
                  "id": "bleeding-finale-1209:b137",
                  "kind": "stop",
                  "text": "Give Orion room to answer; invent no dispatched assassin, named informant or new deadline."
                },
                {
                  "id": "bleeding-finale-1209:b138",
                  "kind": "spoken",
                  "speaker": "VARON",
                  "line": "Good luck."
                },
                {
                  "id": "bleeding-finale-1209:b139",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Varon stops beside Saijah. His hand rises toward the scar behind his ear, then drops to his side."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b140",
                  "kind": "spoken",
                  "speaker": "VARON",
                  "line": "Vena. I…"
                },
                {
                  "id": "bleeding-finale-1209:b141",
                  "kind": "stop",
                  "text": "Saijah has the next words. Do not script a kiss, pursuit or rejection. After her response, resolve his real farewell and record when/how he leaves safely."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o144",
              "label": "They need more time / practical safety first",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b143",
                  "kind": "gmNote",
                  "text": "Keep retention OPEN. Resolve wounds and extraction. He is not secretly defecting while the players rescue him; the cure persists. Return to this conversation at the first safe opportunity."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b146",
          "kind": "card",
          "title": "Free Form — complete present learning limits",
          "items": [
            "Scope: self only, physical living humanoid form. Flesh, nerves, bone and eyes change together. No altered soul, borrowed memories, languages, skills, spell ranks, racial powers, equipment, armor, or phylactery. No animal/dragon/Daedric forms, regeneration, extra limbs, damage bonus, natural weapon, immunity, automatic escape, or automatic deception. This body still suffers ordinary injury. Changing form cannot heal it. He can sustain a chosen form without concentration or an upkeep cost. Sleep/unconsciousness does not strip away the form or undo the cure. Breton is his resting self-image, not a compulsory reset or lifespan bill. Do not age him, shorten his remaining life, or assign racial vulnerabilities from appearance. These require separate design if ever relevant.",
            "Stage 0 -- CURED / UNTRAINED Existing scars and nerve damage cease causing pain. Three total Minors are active immediately. A first small experiment is available, not a complete disguise. Stage 1 is learned through three successful practice sessions, each a Standard Magic roll against his OWN current Magic. One qualifying study session per in-fiction day; multiple combat turns cannot be farmed into days of training. Failed study spends that session without removing accumulated successes or bringing pain back. Natural 20 produces a temporary harmless cosmetic mismatch; it causes no injury.",
            "Stage 1 -- LOCAL CONTROL Minor Action, 1 FP, no roll to repeat a learned alteration: change one feature such as eye color, hair, ear shape, nose or surface skin tone. No stat/racial change. A true new feature can be practised under the same learning rule. Three further successful daily study sessions unlock Stage 2. They may overlap ordinary travel/rest, not an active fight.",
            "Stage 2 -- COMPLETE PRESENTATION Major Action, 3 FP, change the overall humanoid appearance within his existing height/build envelope. No size/reach/movement/strength change. Voice copying, exact impersonation, unfamiliar anatomy and broad changes of stature are NOT yet mastered. A learned appearance requires no roll; convincing someone he is another person uses ordinary opposed deception and evidence. Knowing a face supplies no private knowledge about it.",
            "Future mastery: full humanoid stature/voice and precise impersonation are the long-term direction, not unlocked powers tonight. Build those limits when Stage 2 is earned. Mark the stage honestly; no vague at-will disguise is awarded at Stage 0. His movement reward never depends on study success."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:b147",
          "kind": "exit",
          "description": "Return to the company",
          "targetSceneId": "bleeding-finale-1209:aftermath"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-finale-1209:nora",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "11 — Nora: keep the notes, stay with her",
      "subtitle": "The contact is over. The working is in Saijah’s satchel. This is the next step, not a second reveal.",
      "kind": "conversation",
      "type": "social",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b148",
          "kind": "readAloud",
          "paragraphs": [
            "Nora touches one of the stones at her throat, then lowers her hand."
          ]
        },
        {
          "id": "bleeding-finale-1209:b149",
          "kind": "spoken",
          "speaker": "NORA",
          "line": "Saijah, could we look at what he wrote?"
        },
        {
          "id": "bleeding-finale-1209:b150",
          "kind": "stop",
          "text": "Saijah chooses whether to take out the sheet. Give Orion and Alfonso room to join. Do not take an item out of a PC’s satchel for them. Nora wants company and understanding, not another immediate parental response."
        },
        {
          "id": "bleeding-finale-1209:b151",
          "kind": "card",
          "title": "Give this clue now, not behind the right question",
          "items": [
            "Once they look at the working, remind them aloud: You have contacted the Augur through a crystal. His mind remained in the College’s stone when the crystal was removed.",
            "The Augur is a concrete research partner. The crystal contacts him; it does not hold his entire soul. His continued existence is not proof that Nora’s consumed parents can be restored. Let the players form the comparison before he explains its limit."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:b152",
          "kind": "readAloud",
          "tag": "GM REMINDER — when they inspect the sheet",
          "paragraphs": [
            "You have contacted the Augur through a crystal. His mind remained in the College’s stone when the crystal was removed. You still have that possible source of help."
          ]
        },
        {
          "id": "bleeding-finale-1209:b153",
          "kind": "spoken",
          "speaker": "NORA",
          "line": "Could we ask him about this?"
        },
        {
          "id": "bleeding-finale-1209:b166",
          "kind": "choices",
          "prompt": "What help they actually offer",
          "options": [
            {
              "id": "bleeding-finale-1209:o159",
              "label": "They contact the Augur and the crystal is available",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b154",
                  "kind": "gmNote",
                  "text": "Use the crystal’s actual availability. Do not restore a spent use. Where unknown, agree the state openly before spending it."
                },
                {
                  "id": "bleeding-finale-1209:b155",
                  "kind": "spoken",
                  "speaker": "AUGUR",
                  "line": "Let me see the working. Tell me what happened when she spoke to them."
                },
                {
                  "id": "bleeding-finale-1209:b156",
                  "kind": "stop",
                  "text": "Let players describe the observed contact. Their evidence is the starting point, not a fresh narrated replay."
                },
                {
                  "id": "bleeding-finale-1209:b157",
                  "kind": "spoken",
                  "speaker": "NORA",
                  "line": "They kept trying to hold my hand."
                },
                {
                  "id": "bleeding-finale-1209:b158",
                  "kind": "stop",
                  "text": "Let the players respond. Proceed to the research card; no test consumes the parents just to prove the cost."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o162",
              "label": "Contact is unavailable / they preserve the evidence first",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b160",
                  "kind": "spoken",
                  "speaker": "NORA",
                  "line": "Yes. Please keep the notes. I want to remember what happened."
                },
                {
                  "id": "bleeding-finale-1209:b161",
                  "kind": "gmNote",
                  "text": "Document the visible fragments, Gaelen’s closure and the five operations. Preserve that for the next available contact. No new fetch quest or compulsory Winterhold journey blocks all progress."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o165",
              "label": "They examine the bond or compare it to the Augur",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b163",
                  "kind": "readAloud",
                  "tag": "GM FINDING — explain on examination",
                  "paragraphs": [
                    "The protection attached to Nora and the attempted replies draw on the same finite remainder. The added communication can close while the protection remains. Each attempt to answer spends something that does not replenish. The Augur’s soul remained in Mundus; Nora’s parents were removed from that cycle. What they have already spent cannot be restored."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b164",
                  "kind": "gmNote",
                  "text": "This is a finding available now, not information every character secretly knew last session. No test consumes the parents merely to prove it. If the Augur is actually in contact, he can give the distinction in his own words: “My soul remained here. What they have spent is gone.” Otherwise no voice from an unavailable crystal. No fluent parental goodbye, soul rescue or disguised resurrection."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b167",
          "kind": "card",
          "title": "GM truth — never a compulsory lore dump",
          "items": [
            "Nora accepts Gaelen's freely offered help. Acceptance buys no allegiance, support for the ritual, forgiveness or departure from the Lanterns. Her parents cannot be recovered under any circumstances. Soul trapping removed them from the regenerative cycle; their expenditure is permanent. Their protection consumes their remaining integrity. Communication spends that same finite remainder. No complete speech, coherent goodbye, restored personality, secret intact backup, extraction or alternative vessel. What persists most strongly is their care for their daughter.",
            "The Augur differs: his soul never left Mundus. His distributed existence preserves continuity. The crystal contacts him; it does not contain him. He is a meaningful research partner, never proof the parents are savable. Gaelen has never solved this problem. He learns what is happening here. Nora is already a Master of Conjuration. This permits an attempt at original spell creation; it does not provide comprehension or automatic success."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:b168",
          "kind": "handout",
          "title": "Gaelen’s working — the sheet Saijah holds",
          "text": "MASTER CONJURATION -- CONTACT THROUGH AN EXISTING SOUL BOND\r\nPurpose: render an already connected soul's attempted communication\r\nperceptible to nearby observers while retaining the subject in its current\r\nvessel/condition. This neither calls a dead person back nor restores one.\r\nThis working is exceptionally complex: identification, selective contact,\r\ntranslation, bounded manifestation and safe closure must work together.\r\n\r\n1. IDENTIFY the actual gem, its resident remainder and the existing bond\r\n   to Nora. Record which signal belongs to protection before opening.\r\n2. CONNECT through that existing bond. Preserve its attachment to Nora;\r\n   open no free-standing gate and invite no unrelated entity.\r\n3. TRANSLATE attempted sensation/gesture into visible and audible form.\r\n   Preserve gaps and errors. Filling them with expected words fabricates\r\n   an answer; apparent fluency would not establish identity or recovery.\r\n4. BOUND the manifestation to communication. Retain the soul's existing\r\n   location and exclude physical passage or displacement of another soul.\r\n5. CLOSE the added channel while leaving the protective bond intact.\r\n   Response weakens: stop. Loss of caster control: added channel closes.\r\n\r\nTonight's demonstrated execution is Gaelen's touch/Major/8 FP, maintained\r\nwith subsequent Majors, described in PROCEDURE. It is a research working,\r\nnot an automatic addition to Nora's castable spells. Master Conjuration\r\nis the prerequisite to attempt creation; Nora meets it now. She still\r\nmust understand and construct the operation. Somatic modifications are\r\ndistinct from original spell creation. No invented AP price, study-day\r\nquota, crafting TN, or automatic learn-on-a-roll is charged tonight.\r\nActual original-spell creation rules are not yet designed. If she wants\r\nto begin now, let her document and explain these five operations and\r\nidentify the translation/closure problem to investigate. That produces\r\nusable research, not an uncosted repeat cast or a false rescue unlock.\r\nRepeat contact would still consume her parents even after she masters it."
        },
        {
          "id": "bleeding-finale-1209:b169",
          "kind": "card",
          "title": "Concrete research tonight",
          "items": [
            "Master Conjuration is required to attempt creation; Nora already has it. That is not an automatically learned spell. Spell-creation rules are not yet a published subsystem; do not invent a single-roll unlock, AP price or quota to make this scene seem finished.",
            "Tonight’s useful work: identify which gem/bond is being addressed, compare the five linked operations, mark where the translation preserved errors, and write a safe-closure condition. Ask the participating player what they inspect or contribute. Their actual school mastery and learned expertise determine what they can attempt; no requirement that every helper be a Master simply to keep notes.",
            "The Augur can help analyze continuity, identification and closure. He cannot replenish parental integrity, supply missing words, craft the entire spell for them or guarantee a rescue. Reopening the channel spends the parents; disclose that cost before any voluntary test.",
            "If they examine protection: it and the attempted replies draw on the same finite remainder. The protection still operates when the added communication closes. No new revival counter is assigned, and unknown remaining uses stay unknown. Give the observable causal finding, not an invented battery percentage.",
            "Her grief arc continues through the living. Nora may value Gaelen while working with the party. No demand that she renounce him as the price of care. End the scene on the help the players actually offer."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:b170",
          "kind": "exit",
          "description": "Return to the company",
          "targetSceneId": "bleeding-finale-1209:aftermath"
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    },
    {
      "id": "bleeding-finale-1209:hircine",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "12 — Only if Saijah reaches zero",
      "subtitle": "The later 0HP offer from the existing runsheet. Private voice; no automatic transformation.",
      "kind": "scene",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b171",
          "kind": "gmAlert",
          "text": "Give the ENTIRE price and all offered effects BEFORE asking for consent. Do not hide terms in a closed acceptance button. Read both acceptance notes aloud in plain language before she decides."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b63",
          "kind": "gmNote",
          "text": "The doorway offer was already refused. This later trigger comes from the September28 runsheet’s cm-hircine section. Read privately to Saijah’s player only at0HP. Normal rescue opportunities remain; talking does not consume an ally’s chance to heal her."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b64",
          "kind": "readAloud",
          "paragraphs": [
            "The noise in your skull stops. A voice you know speaks in your head."
          ]
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b65",
          "kind": "spoken",
          "speaker": "HIRCINE",
          "line": "Little sentinel. See how quiet it gets? I can make it stay like this."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b66",
          "kind": "gmNote",
          "text": "Price: the Hawk Talon. Let her ask, refuse, or accept. No forced yes or automatic Ylva conversion. If she asks the terms, give the actual offer below before resolving consent. No promise of resurrecting Mable."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b74",
          "kind": "choices",
          "prompt": "Saijah’s actual choice",
          "options": [
            {
              "id": "bleeding-finale-1209:legacy:bleeding-return:b72",
              "label": "Refuses",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b67",
                  "kind": "gmNote",
                  "text": "He withdraws. She remains at0 under the normal rules; allies may still heal her. Kynareth’s altar remains available. No extra damage for refusal."
                },
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b68",
                  "kind": "exit",
                  "description": "Continue live initiative",
                  "targetSceneId": "bleeding-finale-1209:combat"
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:legacy:bleeding-return:b73",
              "label": "Accepts the Talon trade",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b69",
                  "kind": "gmNote",
                  "text": "Record consent. Migraine silenced, including the Kynareth channel. Skooma no longer worsens addiction. Permanent+2 Might and razor beast claws. Talon becomes a hunting trophy: once/encounter Mark Quarry grants her and allies+2 damage against the marked target. Later Ylva blood-awakening is NOT played now. Kynareth altar branch closes."
                },
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b70",
                  "kind": "gmNote",
                  "text": "Tonight’s explicit completion of previously unfilled numbers: rises at1HP; claws base4 slashing before legal bonuses; marking uses Minor,60ft line of sight. These are new preparation, not recovered canon. No full heal or automatic Alpha form."
                },
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b71",
                  "kind": "exit",
                  "description": "Resume with her actual new state",
                  "targetSceneId": "bleeding-finale-1209:combat"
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
      "id": "bleeding-finale-1209:altar",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "13 — After shutdown: the root altar",
      "subtitle": "The later locked Fire B relic choice, after disruption and only if the Talon trade was refused.",
      "kind": "scene",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b172",
          "kind": "gmAlert",
          "text": "SUCCESS ONLY: array neutralized, fighting over, Talon not traded to Hircine. If ritual completed, skip this scene. The images below are offers, not PC actions."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b135",
          "kind": "gmNote",
          "text": "Uses later locked FireB preparation§4 and September28 endingA; the older June postponement remains historical. Kynareth communicates through sensation and environment. Wait until the fight ends; do not pause Jasper mid-swing for a cutscene."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b136",
          "kind": "readAloud",
          "paragraphs": [
            "Air moves across the exposed root. It carries the smell of rain through the sulfur. Moisture gathers on the stone beneath your hand. The hawk talon and feather warm against you."
          ]
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b137",
          "kind": "readAloud",
          "paragraphs": [
            "You see stones arranged at the foot of the root. The feather rests on them. Then the image changes, and the talon lies there in its place."
          ]
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b138",
          "kind": "gmNote",
          "text": "That is the offered image, not an action Saijah performed. Let her choose whether and which relic to dedicate. Do not explain the goddess through another NPC."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b147",
          "kind": "choices",
          "prompt": "Her dedication",
          "options": [
            {
              "id": "bleeding-finale-1209:legacy:bleeding-return:b144",
              "label": "Talon — The Raptor’s Stoop",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b139",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The talon settles between the stones. An updraft lifts dust from the floor and runs beneath your arms."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b140",
                  "kind": "gmNote",
                  "text": "Spirit of the Hawk bonus movement becomes an attack when it ends on an enemy. Normal Major/Minor remain. Tonight’s explicit completion: own Agility attack, base6 physical before legal bonuses/DR, once per own turn using that movement; no extra FP beyond its usual cost. This is NOT a bonus to the next bowshot or another Bonus action. Record the ability and offered relic."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:legacy:bleeding-return:b145",
              "label": "Feather — Kyne’s Vantage",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b141",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The feather turns in the rising air. Dust lifts from the altar and trails toward the upper stonework."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b142",
                  "kind": "gmNote",
                  "text": "Spirit of the Hawk reposition to high ground grants Advantage on the next attack. Advantage does not add more dice when already granted. Record the dedication; do not also grant Talon power."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:legacy:bleeding-return:b146",
              "label": "She declines or keeps both",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b143",
                  "kind": "gmNote",
                  "text": "Respect it. Relics remain hers and blank. The breeze continues. She can reconsider while the site remains accessible."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b148",
          "kind": "gmNote",
          "text": "Stopping this working does not heal Eldergleam. The Throat component of the pain can subside; the root-network source continues. Let Saijah make her own Tower connection later."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b149",
          "kind": "exit",
          "description": "Return to aftermath; choose the earned outcome",
          "targetSceneId": "bleeding-finale-1209:aftermath"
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
      "id": "bleeding-finale-1209:gear-reward",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "14 — GEAR: the earned Razor route",
      "subtitle": "Only after both scans and the sample. The reward opens a route; it does not select the ending.",
      "kind": "resolution",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b173",
          "kind": "card",
          "title": "Get the evidence without withholding the scene",
          "items": [
            "Intact scan: Major, 6 FP, 60 feet and line of sight to a still-active anchor. Released scan: another Major, 6 FP, same range to the released array/fragments. Actual sample: Minor at reach or an ally’s actual handoff. Spend from GEAR’s actual resources. All three together grant the full officiant competence.",
            "If the intact scan happened before shutdown, it stays recorded. A released scan after shutdown is valid; take time once immediate danger allows. If no intact reading was ever taken and all intact anchors are gone, preserve partial evidence rather than invent a scan or strip his pre-existing records. Missing evidence is not a new betrayal or loyalty debate.",
            "The read-aloud below requires a sample actually in his hand and the full comparison completed. With partial evidence instead, GEAR tells a PC: “I need the intact reading to compare it with this.” Let players propose a real surviving source; do not announce the full reward as earned."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b150",
          "kind": "gmAlert",
          "text": "GATE: intact scan + released scan + retrieved fragment. Partial data does not grant the full procedure. If something missing remains obtainable, give the party that actual opportunity."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b151",
          "kind": "readAloud",
          "paragraphs": [
            "GEAR turns the obsidian fragment between two metal fingers. His lenses shift to the broken surface, then back to you."
          ]
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b152",
          "kind": "spoken",
          "speaker": "GEAR",
          "line": "This is a method for changing the shape of a soul. I can execute the harmonic procedure. The instrument must be Mehrunes’ Razor."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b153",
          "kind": "handout",
          "title": "The earned route — give these terms before any commitment",
          "text": "GEAR can perform the harmonic soul-carving once you obtain Mehrunes’ Razor. You still need a Lorkhan-touched site and a defining aspect of self named aloud and renounced. No extra Tonal Resonator is required for this route.\nThe carved shape can receive dragon souls and instantly learn Shouts. Permanent costs: −2 maximum HP, −2 maximum FP, −2 Persuasion TN, +2 Intimidation TN. Restoration healing deals1 irreducible damage instead of healing. The named sacrifice is truly lost.\nEvery Shout is Major,0FP, followed by Soul Dissonance on the full d20 table below. This is an available future procedure, not something performed or agreed to tonight."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b154",
          "kind": "stop",
          "text": "Give the discovery to the players. Ask what they want to examine or compare. GEAR does not decide they should become False Dragonborn."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b163",
          "kind": "choices",
          "prompt": "What they ask / decide",
          "options": [
            {
              "id": "bleeding-finale-1209:legacy:bleeding-return:b160",
              "label": "Can it make us Dragonborn?",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b155",
                  "kind": "spoken",
                  "speaker": "GEAR",
                  "line": "It can reproduce the shape required to receive a dragon’s soul. The original soul must be cut to make that shape."
                },
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b156",
                  "kind": "gmNote",
                  "text": "Practical officiant competence, not prophecy or a discovery about his own core. Explain ALL costs before consent. He has not acquired the Razor or learned its current location. This route has no extra Tonal Resonator prerequisite."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:legacy:bleeding-return:b161",
              "label": "What does it cost?",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b157",
                  "kind": "gmNote",
                  "text": "Give the whole handout in plain GM language before anyone chooses. Permanent costs are not hidden behind a further question."
                },
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b158",
                  "kind": "handout",
                  "title": "The carved soul — what choosing it means",
                  "text": "Required: Mehrunes’ Razor; a Lorkhan-touched site (Lunar Forge, Underforge, or Atronach Stone on the appropriate night); a defining aspect of self named aloud and renounced. GEAR can perform the harmonic procedure after this earned study.\nBoon: absorb slain dragon souls and instantly learn Shouts from Word Walls/the Elder Scroll. This is a forged soul, not proof of Akatosh’s selection.\nPermanent costs: −2 maximum HP; −2 maximum FP; −2 Persuasion TN; +2 Intimidation TN. Restoration healing deals1 irreducible damage INSTEAD of healing. The defining sacrifice is truly lost.\nA Shout is Major,0FP, immediately followed by the Soul Dissonance d20 backlash. The full table is below. This opens a future option; listening is not consent."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:legacy:bleeding-return:b162",
              "label": "They want a different application / decline",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b159",
                  "kind": "gmNote",
                  "text": "Hear the proposal. GEAR can compare relevant data without solving every metaphysical problem. Record the experiment. Existing Resonator quests still provide their own capabilities. The earned route stays available if they decline it now. No compulsory sacrifice."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b164",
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
          "id": "bleeding-finale-1209:legacy:bleeding-return:b165",
          "kind": "gmNote",
          "text": "Gaelen’s current character document specifies real care on a replaced non-mortal substrate. Do not portray him as emotionless from older ritual language. This reward grants no authority to carve an unwilling person."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b166",
          "kind": "exit",
          "description": "Return to aftermath; choose the earned outcome",
          "targetSceneId": "bleeding-finale-1209:aftermath"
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
      "id": "bleeding-finale-1209:greybeards",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "15 — After shutdown: the Greybeards",
      "subtitle": "Run only after successful disruption. The inner stair preserves the vault secret.",
      "kind": "resolution",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b174",
          "kind": "gmAlert",
          "text": "SUCCESS ONLY: use after actual shutdown, not after completion. Do not declare the masters dead on the failure branch; their condition remains to be learned."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b167",
          "kind": "readAloud",
          "paragraphs": [
            "The masters come down the inner stair when the shaking stops. They hold the wall as they descend. Arngeir stands beside the wounded root, where the black lines have withered to scars in the stone."
          ]
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b168",
          "kind": "spoken",
          "speaker": "ARNGEIR",
          "line": "Staunched. A cut finger, bound. The body of the thing that attacked this mountain is still out there, and still working."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b169",
          "kind": "readAloud",
          "paragraphs": [
            "He bows to the company."
          ]
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b170",
          "kind": "spoken",
          "speaker": "ARNGEIR",
          "line": "The Way of the Voice is open to you. It is a small thing to offer the people who held up the sky. It is what we have."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b181",
          "kind": "choices",
          "prompt": "Their response",
          "options": [
            {
              "id": "bleeding-finale-1209:legacy:bleeding-return:b177",
              "label": "Accept / ask what that means",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b171",
                  "kind": "gmNote",
                  "text": "High Hrothgar offers sanctuary and scholarship. The masters can identify known Word Wall locations; they do not instantly grant Shouts, power, Dragonborn recognition, or special sight. No roll gates the offer."
                },
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b172",
                  "kind": "spoken",
                  "speaker": "ARNGEIR",
                  "line": "You may rest here. Bring us the words you find. We will study them with you."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:legacy:bleeding-return:b178",
              "label": "Challenge their earlier refusal to help",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b173",
                  "kind": "gmNote",
                  "text": "Let the PC speak. Arngeir can hear anger without erasing the earlier doctrine or becoming a travelling warrior."
                },
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b174",
                  "kind": "spoken",
                  "speaker": "ARNGEIR",
                  "line": "I heard what you asked of us. I will hear it again."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:legacy:bleeding-return:b179",
              "label": "Tell them about the vault",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b175",
                  "kind": "gmNote",
                  "text": "This is the party’s disclosure. The masters used the INNER STAIR, not the secret vault. Its location remains secret unless players reveal it. Esbern’s notes contain only what he actually recorded."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:legacy:bleeding-return:b180",
              "label": "They decline and leave",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:legacy:bleeding-return:b176",
                  "kind": "gmNote",
                  "text": "The offer stands. Let them collect companions, remains, cart, evidence, and choose a destination. No insult penalty or compulsory lecture."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b182",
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
          "id": "bleeding-finale-1209:legacy:bleeding-return:b183",
          "kind": "exit",
          "description": "Close tonight on their next choice",
          "targetSceneId": "bleeding-finale-1209:close"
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
      "id": "bleeding-finale-1209:close",
      "moduleId": "bleeding-return:finale-2026-12-09:companions",
      "title": "16 — Esbern, the promises and the road",
      "subtitle": "Close on actual results and player intentions. Do not force the next adventure.",
      "kind": "resolution",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b175",
          "kind": "gmNote",
          "text": "Stage this when they actually reach Esbern at the bronze doors. If he has moved through play, use that position. Success and failure both reach this conversation if survivors get out."
        },
        {
          "id": "bleeding-finale-1209:b176",
          "kind": "readAloud",
          "paragraphs": [
            "Esbern stands beside his notes at the bronze doors. He looks toward the undercroft, then counts the people coming back."
          ]
        },
        {
          "id": "bleeding-finale-1209:b177",
          "kind": "spoken",
          "speaker": "ESBERN",
          "line": "What happened in there?"
        },
        {
          "id": "bleeding-finale-1209:b178",
          "kind": "stop",
          "text": "Let the players report it. If a PC died, give their player room. Do not interrupt a farewell to deliver a hook."
        },
        {
          "id": "bleeding-finale-1209:b179",
          "kind": "spoken",
          "speaker": "ESBERN",
          "line": "I still need the Dragonstone. Without that map, I’m guessing at graves."
        },
        {
          "id": "bleeding-finale-1209:b180",
          "kind": "gmNote",
          "text": "Bleak Falls remains a continuing story objective, not a newly expiring emergency. His request does not move the party. Burial, rest, companion research and other urgent obligations remain real choices."
        },
        {
          "id": "bleeding-finale-1209:legacy:bleeding-return:b190",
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
          "id": "bleeding-finale-1209:legacy:bleeding-return:b208",
          "kind": "card",
          "title": "The larger story — carry the established seeds, do not cash them early",
          "items": [
            "TONIGHT CLOSES THIS RITUAL: the Throat’s working is disrupted or its completion has consequences. This is not the end of the Dagon threat or the campaign. Saving the mountain is a real local victory even if Gaelen escapes.",
            "SAIJAH / ELDERGLEAM: preserve the evidence she encountered: gildergreen corruption, the Throat, the repeated word TOWER and pain from separate sources. The planned connection belongs to her player on the road out, days later. If she makes it now, hear her; never require a predetermined realization or deliver it through an NPC.",
            "DANICA / THE HEART: the real Eldergleam’s location belongs to the chosen sisters. Reconciliation with Danica is the established Kynareth cure route; one sister is in Whiterun, another visiting Solitude. These are GM knowledge until learned. No named map pin or automatic disclosure from Esbern.",
            "OPEN INTERVENTIONS: gildergreen nodes remain saveable. The Solitude node is the planned strong first opportunity; prepare the actual road encounter when the party chooses its road. Hircine’s Alpha/cull alternative remains later, including Ylva’s long-fuse part. Tonight’s Talon choice does not play that reckoning early.",
            "THE CAMPAIGN FORK: GEAR’s earned officiant competence opens the existing False Dragonborn route; Razor, site, sacrifice and costs remain. Bjorn’s unexplained changes continue to support the other path without confirming him here. Neither route is selected tonight by prep.",
            "STRATEGIC THREAD: Esbern still needs the Dragonstone. Bleak Falls leads back toward Alduin’s Wall / Sky Haven and the campaign’s dragon investigation. Burial, rest, companion care and other obligations are real competing priorities; his request does not pick the next adventure.",
            "REWARD PRIORITY: the broad gate outline mentions a Word of Power. The detailed module Scene23 and current runsheet specify sanctuary, scholarship and Word Wall locations instead of an instant Shout. Use that specific reward here; do not invent a new Word or a Dragonborn recognition ceremony."
          ]
        },
        {
          "id": "bleeding-finale-1209:b181",
          "kind": "list",
          "title": "SAVE THE ACTUAL ENDING",
          "items": [
            "Ritual: disrupted / completed / still active at voluntary stop; final shared HP and elapsed full cycles. No claim that the combat ended merely because a transcript ended.",
            "Gaelen and Jasper: alive/dead/escaped/captured; actual keeper survivors; actual deaths and rescues. No automatic return of a dead NPC.",
            "Each sheet: current HP/FP, needles, paralysis and other conditions, spent powers/absorptions/potions, active substances, actual aging. Use the existing save/export; do not press Reset encounter.",
            "Varon: permanent cure, 3 total Minors, Stage 0/practice earned, stay/leave/open and how the company treated him. Nora: working holder, Augur contact, observed findings, next research promise; no invented parent rescue.",
            "GEAR: intact/released/sample each separate; officiant competence only if earned. Saijah: altar dedication/trade only if actually chosen. AP once on success only; collected loot only.",
            "Mable/Balthazar/Mila and all companions accounted for. Burial promise, rest location, player-chosen next intention. New prep is not entered as played canon."
          ]
        },
        {
          "id": "bleeding-finale-1209:b182",
          "kind": "stop",
          "text": "Ask each player for a final action or next-session intention. End once those actions and the actual saves are recorded. The campaign continues beyond this ritual."
        },
        {
          "id": "bleeding-finale-1209:b183",
          "kind": "exit",
          "description": "End tonight. Preserve the outcome and prepare the destination they actually chose."
        }
      ],
      "enemies": [],
      "exits": [],
      "tags": [
        "Fire B",
        "9 December",
        "final three rounds"
      ],
      "schemaVersion": 2
    }
  ]
};
