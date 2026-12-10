/* Generated content only: build_final_three_rounds.ts. Prior editions remain in the campaign archive. */
import type { CampaignModule } from "@/types/campaign";
export const BLEEDING_STAIR_RETURN: CampaignModule = {
  "id": "bleeding-return:finale-2026-12-09:three-fires",
  "name": "The Bleeding Stair — TONIGHT · 9 December · Finale, Aftermath & Three Fires",
  "badge": "9 DECEMBER · FINALE & NEXT GATE",
  "navTitle": "ADDRESS → PICKUP → THREE ROUNDS → OUTCOME → CARE → THREE FIRES",
  "description": "Post-November-30 continuation: Ismara next; shared array 175 remaining (GM recollection); Varon already cured, Nora contact already closed. Three full initiative cycles remain. New edition; prior saves untouched.",
  "sourcePath": "C:\\Users\\fbrown\\Projects\\Frogs-5-skyrim\\Toryggs legacy\\Adventure modules\\choice gate 3\\The Bleeding Stair - Final Three Rounds.module.json",
  "schemaVersion": 2,
  "tierTables": [],
  "scenes": [
    {
      "id": "bleeding-finale-1209:address",
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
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
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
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
            "GEAR chose the Lanterns through Davinia’s existing-records argument. The Augur recorded and scanned the working: the False Dragonborn route is unlocked regardless of ritual outcome. GEAR and the Augur still need a little more data to synthesize a workable ritual, or the party can pursue the Mysterium Xarxes as another route.",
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
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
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
                "title": "GEAR and the Augur — recorded working",
                "items": [
                  "The Augur has recorded and scanned the working. The False Dragonborn route is unlocked regardless of the ritual outcome.",
                  "GEAR and the Augur still need a little more data and synthesis to make a workable ritual; the precise remaining research is not yet specified. The Mysterium Xarxes is another path to the ritual.",
                  "The old intact-scan / released-scan / sample checklist is not a gate. Do not charge its FP or actions unless GEAR actually chooses a separate action using his existing abilities."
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
          "id": "bleeding-finale-1209:b250",
          "kind": "gmAlert",
          "text": "GAELEN’S THREE REMAINING TURN OPPORTUNITIES: Bjorn, Mila, Ylva. Choose their order; use each once. These happen DURING initiative, not in the aftermath. Resolve his existing incapacity and any player interruption. An early shutdown ends the circuit."
        },
        {
          "id": "bleeding-finale-1209:b251",
          "kind": "exit",
          "description": "Gaelen’s turn: Bjorn — loss and Mila",
          "targetSceneId": "bleeding-finale-1209:bjorn-turn"
        },
        {
          "id": "bleeding-finale-1209:b252",
          "kind": "exit",
          "description": "Gaelen’s turn: Mila — memory and care",
          "targetSceneId": "bleeding-finale-1209:mila-turn"
        },
        {
          "id": "bleeding-finale-1209:b253",
          "kind": "exit",
          "description": "Gaelen’s turn: Ylva — the hunt and acceptance",
          "targetSceneId": "bleeding-finale-1209:ylva-turn"
        },
        {
          "id": "bleeding-finale-1209:b254",
          "kind": "gmNote",
          "text": "Before Varon’s next legal turn, tell his controller: he has THREE TOTAL Minor Actions now, subject to conditions and Tempo. Let the controller use his new ease in actual movement/actions; no scripted rescue or guaranteed attack. Shape-changing mastery still requires learning."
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
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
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
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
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
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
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
            "Tonight’s completion is the three-cycle clock, not a real-time alarm. Keep the saved weather zone through this final sequence; do not turn real table debate into extra aging or ritual progress. Shutdown ends this array’s weather. On completion, time remains broken; if combat continues, retain the current weather rules. Once initiative ends, use the continuing temporal effects as fiction until further mechanics are established."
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
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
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
          "text": "Varon’s cure and Nora’s contact already happened. The three remaining companion exchanges are Bjorn, Mila and Ylva, one per available Gaelen turn, not a replay of earlier offers. He never asks anyone to repay his help. An earned ending interrupts preparation."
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
        },
        {
          "id": "bleeding-finale-1209:b255",
          "kind": "exit",
          "description": "Gaelen’s turn: Bjorn — loss and Mila",
          "targetSceneId": "bleeding-finale-1209:bjorn-turn"
        },
        {
          "id": "bleeding-finale-1209:b256",
          "kind": "exit",
          "description": "Gaelen’s turn: Mila — memory and care",
          "targetSceneId": "bleeding-finale-1209:mila-turn"
        },
        {
          "id": "bleeding-finale-1209:b257",
          "kind": "exit",
          "description": "Gaelen’s turn: Ylva — the hunt and acceptance",
          "targetSceneId": "bleeding-finale-1209:ylva-turn"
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
      "id": "bleeding-finale-1209:bjorn-turn",
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
      "title": "06A — Gaelen’s turn: Bjorn",
      "subtitle": "Loss, Mila, and the people he is protecting now.",
      "kind": "conversation",
      "type": "social",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b214",
          "kind": "gmAlert",
          "text": "One opportunity on Gaelen’s real turn, in the order that fits the table. Use each once, only while he and the addressed companion are present and able to respond. Pause for PCs. This is not an extra turn, a loyalty test, or a prerequisite to either ending. If the array ends early, follow the earned result instead of finishing the speeches."
        },
        {
          "id": "bleeding-finale-1209:b215",
          "kind": "readAloud",
          "paragraphs": [
            "Gaelen turns toward Bjorn."
          ]
        },
        {
          "id": "bleeding-finale-1209:b216",
          "kind": "gmNote",
          "text": "Address Bjorn where he actually stands. Gaelen can see his care for Mila; he cannot know Bjorn’s undisclosed marriage or name Mable unless told of her. Delivery: an offer made to a grieving man, not a diagnosis of his entire life."
        },
        {
          "id": "bleeding-finale-1209:b217",
          "kind": "spoken",
          "speaker": "GAELEN",
          "line": "You’ve lost people. I can see how carefully you watch her. I want a world where you don’t have to lose anyone else."
        },
        {
          "id": "bleeding-finale-1209:b218",
          "kind": "spoken",
          "speaker": "BJORN",
          "line": "What happens to her? When your world comes?"
        },
        {
          "id": "bleeding-finale-1209:b219",
          "kind": "stop",
          "text": "Let a player answer or interrupt. Bjorn means Mila’s own self and memories. If that question remains unanswered, continue below; do not require the players to ask the exact question again."
        },
        {
          "id": "bleeding-finale-1209:b220",
          "kind": "spoken",
          "speaker": "GAELEN",
          "line": "I don’t know what she will remember. I can’t promise she will remain as she is."
        },
        {
          "id": "bleeding-finale-1209:b221",
          "kind": "spoken",
          "speaker": "BJORN",
          "line": "Then I can’t let you make that choice for her."
        },
        {
          "id": "bleeding-finale-1209:b222",
          "kind": "stop",
          "text": "Give the players the next words or actions. Bjorn remains with the Lanterns. Gaelen hears the objection; his uncertainty is real. If asked why he continues: “I see what people endure here. I believe we can make something better.” He cannot promise continuity to win the argument."
        },
        {
          "id": "bleeding-finale-1209:b223",
          "kind": "exit",
          "description": "Return to the current turn and clock",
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
      "id": "bleeding-finale-1209:mila-turn",
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
      "title": "06B — Gaelen’s turn: Mila",
      "subtitle": "Her questions concern the people she loves.",
      "kind": "conversation",
      "type": "social",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b224",
          "kind": "gmAlert",
          "text": "One opportunity on Gaelen’s real turn, in the order that fits the table. Use each once, only while he and the addressed companion are present and able to respond. Pause for PCs. This is not an extra turn, a loyalty test, or a prerequisite to either ending. If the array ends early, follow the earned result instead of finishing the speeches."
        },
        {
          "id": "bleeding-finale-1209:b225",
          "kind": "readAloud",
          "paragraphs": [
            "Mila looks from Gaelen to the person beside her."
          ]
        },
        {
          "id": "bleeding-finale-1209:b226",
          "kind": "gmNote",
          "text": "Mila asks a trusted person actually beside her first. Mable’s death and her own aging are known; her mother’s private history is not material for Gaelen to reveal. If Bjorn’s exchange already answered memory, start with her care question rather than replaying the same uncertainty."
        },
        {
          "id": "bleeding-finale-1209:b227",
          "kind": "spoken",
          "speaker": "MILA",
          "line": "Does Mable come with us?"
        },
        {
          "id": "bleeding-finale-1209:b228",
          "kind": "stop",
          "text": "Let the person she addresses answer. If Gaelen is asked, he says: “I don’t know what remains of us afterward.” No fabricated reunion, guarantee that Mable returns, or parental rescue."
        },
        {
          "id": "bleeding-finale-1209:b229",
          "kind": "spoken",
          "speaker": "MILA",
          "line": "Do we remember? Who takes care of us?"
        },
        {
          "id": "bleeding-finale-1209:b230",
          "kind": "stop",
          "text": "Let the players answer. If they turn the question to Gaelen, or leave it with him, use his answer below. They can address her fear without solving the metaphysics."
        },
        {
          "id": "bleeding-finale-1209:b231",
          "kind": "spoken",
          "speaker": "GAELEN",
          "line": "I want everyone to be free of pain. I don’t know what caring for one another will look like afterward."
        },
        {
          "id": "bleeding-finale-1209:b232",
          "kind": "spoken",
          "speaker": "MILA",
          "line": "I want to remember them."
        },
        {
          "id": "bleeding-finale-1209:b233",
          "kind": "stop",
          "text": "Give the room back to the players. Mila remains with the Lanterns. She is asking for people and memories, not conducting a philosophy debate. If a previous answer changes her next question, follow that answer rather than reading through it."
        },
        {
          "id": "bleeding-finale-1209:b234",
          "kind": "exit",
          "description": "Return to the current turn and clock",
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
      "id": "bleeding-finale-1209:ylva-turn",
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
      "title": "06C — Gaelen’s turn: Ylva",
      "subtitle": "The hunt, judgment, and Alfonso’s acceptance.",
      "kind": "conversation",
      "type": "social",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b235",
          "kind": "gmAlert",
          "text": "One opportunity on Gaelen’s real turn, in the order that fits the table. Use each once, only while he and the addressed companion are present and able to respond. Pause for PCs. This is not an extra turn, a loyalty test, or a prerequisite to either ending. If the array ends early, follow the earned result instead of finishing the speeches."
        },
        {
          "id": "bleeding-finale-1209:b236",
          "kind": "gmNote",
          "text": "Check her actual form. She was fighting as a werewolf. Spoken lines require established speech or her own legal return to a speaking form. Do not grant wolf speech, shift her for a speech, or delay the ritual. The nonverbal branch below works if she stays transformed."
        },
        {
          "id": "bleeding-finale-1209:b237",
          "kind": "spoken",
          "speaker": "GAELEN",
          "line": "Rules are the bars, hunter. I am unbending them."
        },
        {
          "id": "bleeding-finale-1209:b247",
          "kind": "choices",
          "prompt": "Ylva’s actual ability to answer",
          "options": [
            {
              "id": "bleeding-finale-1209:o243",
              "label": "She can speak in her present form",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b238",
                  "kind": "spoken",
                  "speaker": "YLVA",
                  "line": "The rules are what make the hunt HOLY. Prey runs, hunter chases, the fastest wins—that is the whole church. You are not freeing anything. You are pissing on the game."
                },
                {
                  "id": "bleeding-finale-1209:b239",
                  "kind": "stop",
                  "text": "Let Alfonso and the others answer. Her objection belongs to her existing faith; it is not a new bargain with Hircine."
                },
                {
                  "id": "bleeding-finale-1209:b240",
                  "kind": "gmNote",
                  "text": "If judgment or her expulsion is actually raised, use the personal answer; otherwise do not tack on a second argument."
                },
                {
                  "id": "bleeding-finale-1209:b241",
                  "kind": "spoken",
                  "speaker": "YLVA",
                  "line": "Alfonso knows what I am. He stays. You’re looking at the whole world and deciding it isn’t good enough."
                },
                {
                  "id": "bleeding-finale-1209:b242",
                  "kind": "stop",
                  "text": "Give Alfonso the next words if he wants them. Ylva’s acceptance of herself and the party’s acceptance of her remain settled."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o246",
              "label": "She remains a werewolf without established speech",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b244",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Ylva turns her head toward Alfonso, then faces Gaelen again. Her lips lift from her teeth."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b245",
                  "kind": "stop",
                  "text": "Give Alfonso or another present player the floor. Use her actual controller’s next legal action; the gesture grants no movement, attack or new power. If nobody answers, let her refusal stand and continue the turn. Save the spoken argument for a real speaking opportunity, if one occurs."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b248",
          "kind": "gmNote",
          "text": "Gaelen’s answer if needed: “I want to end the suffering. I know there are things here you love.” He does not belittle her faith or demand that Alfonso reject her. This moment does not resolve her later Hircine reckoning."
        },
        {
          "id": "bleeding-finale-1209:b249",
          "kind": "exit",
          "description": "Return to the current turn and clock",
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
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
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
                  "id": "bleeding-finale-1209:b258",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Gaelen lowers his hand from the anchor. He looks along the broken channels."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b259",
                  "kind": "spoken",
                  "speaker": "GAELEN",
                  "line": "All right."
                },
                {
                  "id": "bleeding-finale-1209:b260",
                  "kind": "stop",
                  "text": "Hear the players. He accepts that they have stopped him; he does not pretend to agree with their judgment or demand another debate. If they let him leave, continue the departure attempt. If they restrain or attack him, use their real actions first. No protected final speech."
                },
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
          "id": "bleeding-finale-1209:after264",
          "kind": "exit",
          "description": "At the bronze doors, when they actually leave",
          "targetSceneId": "bleeding-finale-1209:esbern-reunion"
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
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
      "title": "07B — Third pulse: the ritual completes",
      "subtitle": "Run only at the third full-cycle boundary with shared HP above zero.",
      "kind": "endings",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:after257",
          "kind": "choices",
          "prompt": "Read from the party’s actual location at the final pulse",
          "options": [
            {
              "id": "bleeding-finale-1209:after-o253",
              "label": "They can still see the array",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b80",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The sap reaches the tops of the three keystones. The shards ring together, one note, held.",
                    "The red light in the floor goes white. The root splits along every black crack at once. Dust rises from the channels, falls, and rises along the same path again."
                  ]
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o256",
              "label": "They withdrew and are outside the undercroft",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after254",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The note from below climbs and holds. Dust rises from the stair, falls, and rises along the same path again."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:after255",
                  "kind": "gmNote",
                  "text": "The Tower is corrupted just as on the inside branch. Do not show unseen events at the root or give Gaelen a protected departure across a room the party has already left. His actual fate still stands."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b81",
          "kind": "gmAlert",
          "text": "Set Rounds remaining to 0 and mark COMPLETED, not disrupted. The Tower is fully corrupted and temporal flow across Tamriel breaks down. This is the same world outcome whether the party fought, withdrew, surrendered or negotiated. Breaking anchors afterward cannot undo the completed working. The campaign continues; do not invent an immediate damage blast or automatic deaths."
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
                  "id": "bleeding-finale-1209:b261",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Gaelen lets out a breath. His shoulders lower."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b262",
                  "kind": "spoken",
                  "speaker": "GAELEN",
                  "line": "Jasper. Let them go."
                },
                {
                  "id": "bleeding-finale-1209:b263",
                  "kind": "stop",
                  "text": "Jasper’s player answers for Jasper. This is a request, not a compulsory surrender or end to combat."
                },
                {
                  "id": "bleeding-finale-1209:b264",
                  "kind": "spoken",
                  "speaker": "GAELEN",
                  "line": "If anyone needs help, I can stay."
                },
                {
                  "id": "bleeding-finale-1209:b265",
                  "kind": "stop",
                  "text": "Give the Lanterns the choice to accept, refuse, attack or ask questions. If they accept, ask whom he may approach and what they need. Use only his remaining resources and established healing; no full-party refill, resurrection or claim he can fix broken time. Resolve offered help before a voluntary departure. If nobody wants him to stay, proceed to the actual departure attempt."
                },
                {
                  "id": "bleeding-finale-1209:b266",
                  "kind": "gmNote",
                  "text": "Read the departure below only when he actually attempts to leave, after accepted care or the party’s refusal. If restrained, keep him present and resolve those restraints first."
                },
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
          "id": "bleeding-finale-1209:after261",
          "kind": "choices",
          "prompt": "If the root remains in sight",
          "options": [
            {
              "id": "bleeding-finale-1209:after-o258",
              "label": "They are still in the chamber",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b89",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The white light runs up the split root and out of sight. Along the open channels, the black stain spreads beyond the grooves into the surrounding stone."
                  ]
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o260",
              "label": "They are elsewhere",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after259",
                  "kind": "gmNote",
                  "text": "Omit the unseen root detail. Use the repeated dust and their real surroundings. Proceed with the same completed outcome and actual extraction."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b90",
          "kind": "list",
          "title": "GM — exact consequence scope",
          "items": [
            "The working fully corrupts the Throat: the Tower remains present, but the temporal order it supports breaks down across all Tamriel. The mountain’s distortions were the warning; time is now affected beyond it. Exact effects, locations and pace remain to be established through play. This is not a lesser effect caused by damage to the array.",
            "If combat continues, retain the current temporal weather rules. Once initiative ends, the corruption persists; do not keep rolling a combat action table for ordinary travel. Retain all actual aging, wounds and conditions. The ritual itself has finished.",
            "The wider Unmaking accelerates. The Greybeards actively resist the Tower’s fall through reality-shaping Thu’um, maintaining High Hrothgar rather than evacuating. Paarthurnax remains on the Throat. Their immediate encounter is prepared in15B if the party visits. This local resistance does not reverse the ritual or repair Tamriel. No automatic death report or success-only sanctuary/scholarship reward.",
            "Saijah’s mountain-linked distress worsens unless her chosen Hircine trade already silenced that channel. Describe pain, not new numerical penalties or involuntary belief. Eldergleam remains threatened.",
            "AP: 1 each for the defeated troll, retained even if the ritual completes. No additional ritual-success AP on this branch. Count the troll award once; if already recorded, do not award it again. No success-only altar dedication or automatic loot. Already-earned evidence, Varon’s permanent cure and Nora’s working remain theirs."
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
          "id": "bleeding-finale-1209:after265",
          "kind": "exit",
          "description": "At the bronze doors, when they actually leave",
          "targetSceneId": "bleeding-finale-1209:esbern-reunion"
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
        },
        {
          "id": "bleeding-finale-1209:b211",
          "kind": "exit",
          "description": "Completed ritual only: obsidian reward and broken time",
          "targetSceneId": "bleeding-finale-1209:fractured-time"
        },
        {
          "id": "bleeding-finale-1209:b304",
          "kind": "exit",
          "description": "Completed ritual only: return to High Hrothgar",
          "targetSceneId": "bleeding-finale-1209:greybeards-completion"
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
      "id": "bleeding-finale-1209:fractured-time",
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
      "title": "07C — Completion: the shards and broken time",
      "subtitle": "Use only after the ritual completes. The reward and the global consequence both endure.",
      "kind": "resolution",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b190",
          "kind": "gmAlert",
          "text": "FAILURE ONLY: the array completed. Temporal flow across Tamriel is broken. The same world consequence follows fighting, withdrawal, surrender or negotiation. The ritual is not weakened by damage short of shutdown."
        },
        {
          "id": "bleeding-finale-1209:b191",
          "kind": "readAloud",
          "paragraphs": [
            "The light inside the obsidian shifts. For a moment, a crack crosses the surface of one shard. It closes, then opens again."
          ]
        },
        {
          "id": "bleeding-finale-1209:b267",
          "kind": "readAloud",
          "paragraphs": [
            "Five fragments lie along the open channels. Dust beside them rises and falls in repeated trails. Light catches each black edge several times as it turns on the stone."
          ]
        },
        {
          "id": "bleeding-finale-1209:b192",
          "kind": "gmNote",
          "text": "There are five usable fragments, enough for the five players, distributed across the array. They must actually be recovered when accessible; do not put one in a character’s possession without their action. If the party leaves the chamber, the pieces remain at the array until events establish otherwise. The fragments are permanent items; record who has each."
        },
        {
          "id": "bleeding-finale-1209:b193",
          "kind": "stop",
          "text": "Tell the table now: these are five recoverable permanent Tempo shards, one for each player. Read the full handout below before anyone spends HP; access to the rule does not require a check or the right question. Players still choose whether to retrieve and carry them. If danger remains, retrieval uses their actual legal actions. The visible dust is a clue, not general temporal immunity."
        },
        {
          "id": "bleeding-finale-1209:b274",
          "kind": "choices",
          "prompt": "A safe first demonstration, if they choose to handle one",
          "options": [
            {
              "id": "bleeding-finale-1209:o271",
              "label": "A character retrieves and carries a shard",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b268",
                  "kind": "gmNote",
                  "text": "Offer a free 1× trial at that bearer’s next turn. Ask whether they choose it; never charge 10/20/30 HP to demonstrate the reward. The test uses their actual chosen action and existing injuries."
                },
                {
                  "id": "bleeding-finale-1209:b269",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The dust beside the channel repeats its fall."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b270",
                  "kind": "stop",
                  "text": "Let the bearer choose a legal action at the stated 1× economy. Other characters keep their actual Tempo. Give the remaining costs and limits from the handout before any higher setting."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o273",
              "label": "They leave the fragments where they are",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b272",
                  "kind": "gmNote",
                  "text": "Record the location. They remain recoverable unless later events change that. Do not place them secretly in inventories or force a return trip now."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b194",
          "kind": "handout",
          "title": "Dawn Obsidian — personal Tempo",
          "text": "A character carrying one empowered shard can choose their own personal Tempo anywhere, at the start of each turn. Choose once for that turn; this replaces the weather’s action-economy result for that bearer. The shard does not protect anyone else or make the bearer immune to other temporal effects.\n\n1×: 1 Major and 1 Minor; no HP cost. 2×: 2 Majors and 2 Minors; pay 10 irreducible HP. 3×: 3 Majors and 3 Minors; pay 20 irreducible HP and take −4 to all rolls that turn. 4×: 4 Majors and 4 Minors; pay 30 irreducible HP and take −6 to all rolls that turn; lose the next Major.\n\nPay before acting. The HP cost cannot be reduced and cannot reduce you to 0 HP. Bonus Actions, Reactions and Free Actions do not multiply. After choosing 4×, your next turn is capped at 2×. Extra turns do not create extra ritual pulses. Conditions and actual action restrictions still apply.\n\nEach shard serves its current bearer. A shard grants no extra HP and no immunity to aging, injury, or the consequences of broken time."
        },
        {
          "id": "bleeding-finale-1209:b195",
          "kind": "gmNote",
          "text": "These are the Jasper-scale prices discussed for the reward; the highest levels may be unaffordable at current HP. Higher HP later can make them possible. No additional charge, attunement quest or per-adventure limit is established."
        },
        {
          "id": "bleeding-finale-1209:b196",
          "kind": "card",
          "title": "Across Tamriel — GM guidance",
          "items": [
            "Time breaks down across Tamriel as soon as the ritual completes; effects are uneven across places and people. The mountain’s existing distortions were the warning, not the limit of the new condition.",
            "Show effects through travel, food and medicine, separated loved ones, messengers and orders arriving out of sequence. Let people investigate and react. Keep the Dragon Cult, Dagon and other threats distinct; broken time can disrupt their existing plans without making them allies.",
            "The shards control the bearer’s combat Tempo. They do not automatically synchronize the group, prevent aging, repair the Tower or erase other temporal effects. Do not impose new aging rolls or numerical penalties without an established rule.",
            "Wider effects emerge through people and places actually encountered. High Hrothgar and its residents remain available in scene15B; the summit and later campaign route remain intact. Do not narrate the end of Tamriel, automatic deaths or a fixed immediate global schedule."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:b208",
          "kind": "choices",
          "prompt": "What the party actually does",
          "options": [
            {
              "id": "bleeding-finale-1209:o200",
              "label": "They reach Esbern at the bronze doors",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after262",
                  "kind": "exit",
                  "description": "First reunion at the bronze doors",
                  "targetSceneId": "bleeding-finale-1209:esbern-reunion"
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o202",
              "label": "They reach the den and Mable’s remains",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after263",
                  "kind": "exit",
                  "description": "Mable and Balthazar in the upper den",
                  "targetSceneId": "bleeding-finale-1209:den-return"
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o207",
              "label": "They reach Ivarstead and the people can be met",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b203",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The smell of warm bread reaches the common room. A plate on the counter holds a loaf with green mold across its cut face. Beside it, a second loaf is warm to the touch."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:b204",
                  "kind": "spoken",
                  "speaker": "INNKEEPER",
                  "line": "Klimmek came back this morning."
                },
                {
                  "id": "bleeding-finale-1209:b205",
                  "kind": "gmNote",
                  "text": "If Klimmek is present and the actual timeline permits, he says he has been back for days. Treat both accounts as what those people experienced; do not force the party to settle the discrepancy immediately. If a character is absent or events contradict this setup, adapt the same local time discrepancy to people actually present."
                },
                {
                  "id": "bleeding-finale-1209:b206",
                  "kind": "stop",
                  "text": "Let the players question them, inspect the food, help, or choose their next destination."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b209",
          "kind": "exit",
          "description": "After danger: people, evidence and choices",
          "targetSceneId": "bleeding-finale-1209:aftermath"
        },
        {
          "id": "bleeding-finale-1209:b210",
          "kind": "exit",
          "description": "Return to Esbern and the road",
          "targetSceneId": "bleeding-finale-1209:close"
        },
        {
          "id": "bleeding-finale-1209:b305",
          "kind": "exit",
          "description": "Completed ritual only: return to High Hrothgar",
          "targetSceneId": "bleeding-finale-1209:greybeards-completion"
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
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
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
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
      "title": "09 — After danger: give them room",
      "subtitle": "The danger has actually ended. Give the result room, then let players choose their next action.",
      "kind": "resolution",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:after1",
          "kind": "gmAlert",
          "text": "Use only after hostilities and immediate rescue are settled. Gaelen/Jasper are gone only if play put them there. If the array is still active, its remaining pulses still resolve. Never mark a fight finished because the villains left while the working continues."
        },
        {
          "id": "bleeding-finale-1209:after2",
          "kind": "gmNote",
          "text": "Default route when players ask what comes next: immediate care and the relevant root reward here; Esbern at the bronze doors on the way out; through the vault to Mable and Balthazar in the den; the monastery if they choose it; departure arrangements before descending. Varon/Nora/GEAR use whichever safe pause the players choose. This is a route through the actual spaces, not a compulsory NPC conversation circuit."
        },
        {
          "id": "bleeding-finale-1209:after9",
          "kind": "choices",
          "prompt": "READ THE ACTUAL RESULT — one opening",
          "options": [
            {
              "id": "bleeding-finale-1209:after-o5",
              "label": "The array was stopped",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after3",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The note beneath the floor has fallen away. Broken obsidian lies across the channels. The sap has drawn back into the root, leaving black lines in the stone.",
                    "Footsteps and breathing carry across the chamber. The stair to the bronze doors is clear."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:after4",
                  "kind": "gmNote",
                  "text": "Use the final sentence only once the exit really is clear. Retain any actual obstruction or combatant; do not create a new one. Temporal combat weather from this array has ended. Aging, injuries, skooma and existing unrelated conditions remain."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o8",
              "label": "The ritual completed",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after6",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Red light runs through the split root. Dust rises from a channel, falls, and follows the same trail upward again. Five black fragments catch the light along the array.",
                    "The stair leads back toward the bronze doors."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:after7",
                  "kind": "gmNote",
                  "text": "Time is corrupted across Tamriel. The repeated dust is the local evidence now; the characters do not receive an omniscient report of every province. No new blast, unavoidable injury, aging roll or collapse accompanies this scene. The known exit remains usable unless actual play changed it."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:after10",
          "kind": "stop",
          "text": "Hold the silence long enough for a player to speak. Then ask aloud: “What does everyone do?” Name visible wounds from the actual sheets. Let them gather people, treat someone, inspect the root, talk or leave. Do not start the companion conversations on top of their first reaction."
        },
        {
          "id": "bleeding-finale-1209:after11",
          "kind": "list",
          "title": "TELL THE PLAYERS THEIR AP AWARD",
          "items": [
            "The troll awards 1 AP per player in either outcome. Stopping the ritual awards 1 additional AP per player. Total: 1 AP on failure, 2 AP on success. Count each award once; if the troll AP is already recorded, add only the outstanding ritual AP."
          ]
        },
        {
          "id": "bleeding-finale-1209:after26",
          "kind": "choices",
          "prompt": "A playable opening if they need one — use only the present need",
          "options": [
            {
              "id": "bleeding-finale-1209:after-o15",
              "label": "They are quiet and someone needs help",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after12",
                  "kind": "gmNote",
                  "text": "Choose the living companion who actually needs aid and is able to speak. Acknowledge the wounds already established; invent none to manufacture this opening."
                },
                {
                  "id": "bleeding-finale-1209:after13",
                  "kind": "spoken",
                  "speaker": "WOUNDED COMPANION",
                  "line": "Can someone help me to the stairs?"
                },
                {
                  "id": "bleeding-finale-1209:after14",
                  "kind": "stop",
                  "text": "Ask who responds and how. A willing lift or escort is not a persuasion check. Preserve actual movement or carrying limits if danger remains. Use only the healing/potions the party actually has; no authored cure, automatic rest or refill is granted here."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o19",
              "label": "They are ready to move, but have not accounted for Mable",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after16",
                  "kind": "spoken",
                  "speaker": "BJORN",
                  "line": "We need to go back for Mable. Balthazar’s still up there."
                },
                {
                  "id": "bleeding-finale-1209:after17",
                  "kind": "stop",
                  "text": "Address a player with Bjorn. Let them agree, ask about the route or make another plan. This is a reminder of an existing obligation, not a new test of whether Bjorn stays."
                },
                {
                  "id": "bleeding-finale-1209:after18",
                  "kind": "exit",
                  "description": "On the way back: Esbern at the bronze doors",
                  "targetSceneId": "bleeding-finale-1209:esbern-reunion"
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o25",
              "label": "Alfonso seeks Ylva after the danger",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after20",
                  "kind": "gmNote",
                  "text": "If she is still a werewolf without established speech, use the physical greeting only. Any transformation or action remains hers under the actual rules."
                },
                {
                  "id": "bleeding-finale-1209:after21",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Ylva comes alongside Alfonso. She rests her forearm against his."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:after22",
                  "kind": "stop",
                  "text": "Alfonso has the next words or gesture. Her acceptance of herself and allegiance are settled."
                },
                {
                  "id": "bleeding-finale-1209:after23",
                  "kind": "spoken",
                  "speaker": "YLVA — only in a speaking form",
                  "line": "Come with me? I want to see that hall again."
                },
                {
                  "id": "bleeding-finale-1209:after24",
                  "kind": "gmNote",
                  "text": "She means the vault of the first Companions they already explored. If they stop there, let Alfonso choose what to revisit. No new treasure, theological conversion, Hircine reckoning or duplicate reward is added."
                }
              ]
            }
          ]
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
            "The Augur’s recording has unlocked the False Dragonborn route regardless of ritual outcome. GEAR and the Augur need a little more data to synthesize a usable ritual, or the party can pursue the Mysterium Xarxes as another route. Do not require the former intact-scan/released-scan/sample checklist."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:after27",
          "kind": "gmNote",
          "text": "Pacing: choose conversations from what the players do. If they head out immediately, Esbern is at the bronze doors before the upper den. Varon and Nora can speak at the first safe pause; do not teleport anyone or charge an emotional scene a combat round after initiative has ended."
        },
        {
          "id": "bleeding-finale-1209:after28",
          "kind": "exit",
          "description": "Varon: relief, first practice, and his own future",
          "targetSceneId": "bleeding-finale-1209:varon"
        },
        {
          "id": "bleeding-finale-1209:after29",
          "kind": "exit",
          "description": "Nora: company and the first useful research",
          "targetSceneId": "bleeding-finale-1209:nora"
        },
        {
          "id": "bleeding-finale-1209:after30",
          "kind": "exit",
          "description": "GEAR: the recording and the False Dragonborn route",
          "targetSceneId": "bleeding-finale-1209:gear-reward"
        },
        {
          "id": "bleeding-finale-1209:after31",
          "kind": "exit",
          "description": "Shutdown only: Saijah’s offered dedication",
          "targetSceneId": "bleeding-finale-1209:altar"
        },
        {
          "id": "bleeding-finale-1209:after32",
          "kind": "exit",
          "description": "Completion only: recover and explain the Tempo shards",
          "targetSceneId": "bleeding-finale-1209:fractured-time"
        },
        {
          "id": "bleeding-finale-1209:after33",
          "kind": "exit",
          "description": "At the bronze doors: the first reunion with Esbern",
          "targetSceneId": "bleeding-finale-1209:esbern-reunion"
        },
        {
          "id": "bleeding-finale-1209:after34",
          "kind": "exit",
          "description": "Shutdown only: the masters arrive by the inner stair",
          "targetSceneId": "bleeding-finale-1209:greybeards"
        },
        {
          "id": "bleeding-finale-1209:after35",
          "kind": "exit",
          "description": "Completion only, if they visit: High Hrothgar’s resistance",
          "targetSceneId": "bleeding-finale-1209:greybeards-completion"
        },
        {
          "id": "bleeding-finale-1209:after36",
          "kind": "exit",
          "description": "At the upper den: Mable and Balthazar",
          "targetSceneId": "bleeding-finale-1209:den-return"
        },
        {
          "id": "bleeding-finale-1209:after37",
          "kind": "exit",
          "description": "Everyone accounted for: prepare to descend",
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
      "id": "bleeding-finale-1209:varon",
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
      "title": "10 — Varon chooses what comes next",
      "subtitle": "The permanent cure is already real. Let a player share the relief and his next choice.",
      "kind": "conversation",
      "type": "social",
      "blocks": [
        {
          "id": "bleeding-finale-1209:after38",
          "kind": "readAloud",
          "paragraphs": [
            "Varon opens his hand and turns it over. His thumb moves behind his ear, then follows the line of his jaw. He repeats the movement."
          ]
        },
        {
          "id": "bleeding-finale-1209:after39",
          "kind": "spoken",
          "speaker": "VARON",
          "line": "It still doesn’t hurt."
        },
        {
          "id": "bleeding-finale-1209:after40",
          "kind": "stop",
          "text": "Address Saijah or Alfonso, whichever is actually beside him. Let their response set the scene. If he has ordinary new battle wounds, distinguish them openly: the old nerve pain is gone; those injuries still need treatment."
        },
        {
          "id": "bleeding-finale-1209:after52",
          "kind": "choices",
          "prompt": "How he takes their response",
          "options": [
            {
              "id": "bleeding-finale-1209:after-o44",
              "label": "They are glad for him / ask how it feels",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after41",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Varon bends his wrist farther, watching the skin move over it."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:after42",
                  "kind": "spoken",
                  "speaker": "VARON",
                  "line": "I keep waiting for it to start again."
                },
                {
                  "id": "bleeding-finale-1209:after43",
                  "kind": "stop",
                  "text": "Let the player answer. An offered touch or examination is their action; do not place their hand on him for them. Let this remain relief rather than using it as the opening of a lecture."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o48",
              "label": "They still want to examine whether the cure is dangerous",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after45",
                  "kind": "spoken",
                  "speaker": "VARON",
                  "line": "You can look. Ask me before you change anything."
                },
                {
                  "id": "bleeding-finale-1209:after46",
                  "kind": "gmNote",
                  "text": "A physical examination finds coherent living tissue where the old scarred seams were. No illusion hides the same damage underneath. No curse, allegiance, secret debt or Gaelen-dependent upkeep is present. Give that finding on the examination; a roll does not decide whether the cure was genuine."
                },
                {
                  "id": "bleeding-finale-1209:after47",
                  "kind": "stop",
                  "text": "Let the player state what they actually inspect. An invasive test or spell still needs his consent and its normal procedure. Do not reopen the parental channel as a comparison."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o51",
              "label": "They condemn him for accepting / demand he reject Gaelen",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after49",
                  "kind": "spoken",
                  "speaker": "VARON",
                  "line": "I was hurting. He offered help. I wanted it."
                },
                {
                  "id": "bleeding-finale-1209:after50",
                  "kind": "stop",
                  "text": "Let the addressed player answer. Respect for his bodily choice matters. Disagreement about the ritual does not itself drive him away; coercion and treating his relief as betrayal can. No hidden loyalty roll decides the conversation."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:after72",
          "kind": "choices",
          "prompt": "First practice — only with time, safety, and his participation",
          "options": [
            {
              "id": "bleeding-finale-1209:after-o68",
              "label": "He has a safe pause and chooses to try",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after53",
                  "kind": "spoken",
                  "speaker": "VARON",
                  "line": "He said I could learn to change it. Will you stay while I try?"
                },
                {
                  "id": "bleeding-finale-1209:after54",
                  "kind": "stop",
                  "text": "Give the player a response. Use one Standard Magic roll against Varon’s current own Magic. This is the day’s one qualifying practice session, not a Minor-action disguise. Do not charge a new FP price or let repeated rolls farm progress."
                },
                {
                  "id": "bleeding-finale-1209:after67",
                  "kind": "choices",
                  "prompt": "The actual practice result",
                  "options": [
                    {
                      "id": "bleeding-finale-1209:after-o58",
                      "label": "Success",
                      "blocks": [
                        {
                          "id": "bleeding-finale-1209:after55",
                          "kind": "readAloud",
                          "paragraphs": [
                            "One ear tip lengthens beneath Varon’s fingers. He follows its edge, draws a breath, and guides it back."
                          ]
                        },
                        {
                          "id": "bleeding-finale-1209:after56",
                          "kind": "spoken",
                          "speaker": "VARON",
                          "line": "Did you see that?"
                        },
                        {
                          "id": "bleeding-finale-1209:after57",
                          "kind": "stop",
                          "text": "Let the player respond. Record one study success. Stage1 requires three successful daily sessions; this is a first glimpse, not mastered local control or a full disguise."
                        }
                      ]
                    },
                    {
                      "id": "bleeding-finale-1209:after-o62",
                      "label": "Failure, other than natural20",
                      "blocks": [
                        {
                          "id": "bleeding-finale-1209:after59",
                          "kind": "readAloud",
                          "paragraphs": [
                            "Varon presses two fingers to his ear, then lowers his hand."
                          ]
                        },
                        {
                          "id": "bleeding-finale-1209:after60",
                          "kind": "spoken",
                          "speaker": "VARON",
                          "line": "I’ll try again tomorrow."
                        },
                        {
                          "id": "bleeding-finale-1209:after61",
                          "kind": "gmNote",
                          "text": "The practice session is spent. Retain prior successes and the permanent cure. The next qualifying session is another in-fiction day, not another immediate roll."
                        }
                      ]
                    },
                    {
                      "id": "bleeding-finale-1209:after-o66",
                      "label": "Natural20 — harmless cosmetic mismatch",
                      "blocks": [
                        {
                          "id": "bleeding-finale-1209:after63",
                          "kind": "readAloud",
                          "paragraphs": [
                            "Both ear tips sharpen to different lengths. Varon feels one, then the other."
                          ]
                        },
                        {
                          "id": "bleeding-finale-1209:after64",
                          "kind": "spoken",
                          "speaker": "VARON",
                          "line": "I meant to change one."
                        },
                        {
                          "id": "bleeding-finale-1209:after65",
                          "kind": "gmNote",
                          "text": "Temporary harmless mismatch only. No damage, pain relapse, racial package, disguise mastery or permanence. Record the failed day’s session; let the harmless change settle without another roll tax."
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o71",
              "label": "Unsafe, rushed, or he wants to wait",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after69",
                  "kind": "spoken",
                  "speaker": "VARON",
                  "line": "Later. I want somewhere I can sit."
                },
                {
                  "id": "bleeding-finale-1209:after70",
                  "kind": "gmNote",
                  "text": "Keep the practice available for the first real safe pause. Three total Minor Actions already apply and never depend on this roll succeeding."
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
          "id": "bleeding-finale-1209:after82",
          "kind": "choices",
          "prompt": "His future — decide from the actual conversation, not a mandatory departure",
          "options": [
            {
              "id": "bleeding-finale-1209:after-o77",
              "label": "He stays with the company",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after73",
                  "kind": "spoken",
                  "speaker": "VARON",
                  "line": "I want to stay with you."
                },
                {
                  "id": "bleeding-finale-1209:after74",
                  "kind": "stop",
                  "text": "Give the addressed PC time to answer. Ask what practical support they actually offer: time to learn, treatment of new wounds, company or help with obligations."
                },
                {
                  "id": "bleeding-finale-1209:after75",
                  "kind": "spoken",
                  "speaker": "VARON",
                  "line": "Help me learn what I can do with this."
                },
                {
                  "id": "bleeding-finale-1209:after76",
                  "kind": "gmNote",
                  "text": "Record the offered help and his decision. If asked to condemn Gaelen, he can answer: “He helped me. I’m going to remember that.” He can remain an ally with a different view; no renunciation buys retention."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o78",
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
              "id": "bleeding-finale-1209:after-o81",
              "label": "He has not decided / rescue takes priority",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after79",
                  "kind": "spoken",
                  "speaker": "VARON",
                  "line": "Let’s get everyone out first."
                },
                {
                  "id": "bleeding-finale-1209:after80",
                  "kind": "gmNote",
                  "text": "Record OPEN. No unseen defection while the party carries wounded. Return to his decision during an actual pause; do not withhold the cure or movement benefit until he answers."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:after83",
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
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
      "title": "11 — Nora: keep the notes, stay with her",
      "subtitle": "The contact is over. The working is in Saijah’s satchel. This is the next step, not a second reveal.",
      "kind": "conversation",
      "type": "social",
      "blocks": [
        {
          "id": "bleeding-finale-1209:after84",
          "kind": "readAloud",
          "paragraphs": [
            "Nora holds one of the stones at her throat between her finger and thumb. She lets it rest against her chest and turns toward Saijah."
          ]
        },
        {
          "id": "bleeding-finale-1209:after85",
          "kind": "spoken",
          "speaker": "NORA",
          "line": "Could we look at what he wrote?"
        },
        {
          "id": "bleeding-finale-1209:after86",
          "kind": "stop",
          "text": "Saijah chooses whether to take out the sheet she actually holds. If she is elsewhere or unable to respond, Nora asks the present player to help her reach Saijah; do not transfer the sheet offscreen. Orion and Alfonso may join if present."
        },
        {
          "id": "bleeding-finale-1209:after97",
          "kind": "choices",
          "prompt": "What she needs from the player now",
          "options": [
            {
              "id": "bleeding-finale-1209:after-o90",
              "label": "They sit with her / ask how she is",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after87",
                  "kind": "spoken",
                  "speaker": "NORA",
                  "line": "They kept trying to hold my hand."
                },
                {
                  "id": "bleeding-finale-1209:after88",
                  "kind": "readAloud",
                  "paragraphs": [
                    "She opens her palm above the stone."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:after89",
                  "kind": "stop",
                  "text": "Let the player speak, stay quiet, or offer contact. Nora does not produce an elegant conclusion about grief or demand a reply from her parents. If they ask whether she wants to try again: “I want to understand what happened first.”"
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o93",
              "label": "They need to move or cannot study yet",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after91",
                  "kind": "spoken",
                  "speaker": "NORA",
                  "line": "Please keep it safe. Will you look at it with me when we stop?"
                },
                {
                  "id": "bleeding-finale-1209:after92",
                  "kind": "stop",
                  "text": "Hear the actual promise and record it. Do not turn an urgent evacuation into abandonment, force a new contact, or require a trip to Winterhold before notes can be kept."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o96",
              "label": "They tell her to forget it or stop caring about Gaelen’s help",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after94",
                  "kind": "spoken",
                  "speaker": "NORA",
                  "line": "I’m keeping what he gave me. I want to understand it."
                },
                {
                  "id": "bleeding-finale-1209:after95",
                  "kind": "stop",
                  "text": "Give the player the floor. Nora can accept help from both Gaelen and her friends without joining him or agreeing to his ritual. Do not resolve her whole grief arc in this reply."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:after98",
          "kind": "readAloud",
          "tag": "GM REMINDER — give when the working enters the conversation",
          "paragraphs": [
            "You have contacted the Augur through a crystal. His mind remained in the College’s stone when the crystal was removed. You still have that possible source of help."
          ]
        },
        {
          "id": "bleeding-finale-1209:after99",
          "kind": "spoken",
          "speaker": "NORA",
          "line": "Could we ask him about this?"
        },
        {
          "id": "bleeding-finale-1209:after111",
          "kind": "choices",
          "prompt": "The useful next step",
          "options": [
            {
              "id": "bleeding-finale-1209:after-o107",
              "label": "They contact the Augur with an available crystal",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after100",
                  "kind": "gmNote",
                  "text": "Use the actual crystal and remaining availability. Do not restore a spent use or treat the crystal as his soul-vessel. Settle an unknown resource openly before expenditure."
                },
                {
                  "id": "bleeding-finale-1209:after101",
                  "kind": "spoken",
                  "speaker": "AUGUR",
                  "line": "Let me see the working. Tell me what happened when she spoke to them."
                },
                {
                  "id": "bleeding-finale-1209:after102",
                  "kind": "stop",
                  "text": "The players give their account: attempted handclasp, repeated sound, deterioration and closure. Do not replay an image above Nora’s hands to illustrate their description."
                },
                {
                  "id": "bleeding-finale-1209:after103",
                  "kind": "spoken",
                  "speaker": "AUGUR",
                  "line": "Show me where he closed the connection."
                },
                {
                  "id": "bleeding-finale-1209:after104",
                  "kind": "stop",
                  "text": "Let a player identify or ask about the fifth operation. The complete working below gives them the actual material to discuss. If nobody can parse the mark, he can point to the closure figure on the sheet; there is no correct-question gate."
                },
                {
                  "id": "bleeding-finale-1209:after105",
                  "kind": "spoken",
                  "speaker": "AUGUR",
                  "line": "That is the part to keep separate from her protection. Study it before you open anything again."
                },
                {
                  "id": "bleeding-finale-1209:after106",
                  "kind": "gmNote",
                  "text": "This supplies a concrete analysis task, not a castable new spell. His assistance does not replace Nora’s work or require the parents to answer again."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o110",
              "label": "The crystal is unavailable / they begin with their own notes",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after108",
                  "kind": "spoken",
                  "speaker": "NORA",
                  "line": "Tell me what you saw. I want to write it beside his drawings."
                },
                {
                  "id": "bleeding-finale-1209:after109",
                  "kind": "stop",
                  "text": "Let each participating player contribute an observed detail or a question. Record what they actually say. Use the five-operation card below as the worksheet; this is real evidence preservation, not an invented daily progress currency."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b168",
          "kind": "handout",
          "title": "Gaelen’s working — the sheet Saijah holds",
          "text": "MASTER CONJURATION -- CONTACT THROUGH AN EXISTING SOUL BOND\r\nPurpose: render an already connected soul's attempted communication\r\nperceptible to nearby observers while retaining the subject in its current\r\nvessel/condition. This neither calls a dead person back nor restores one.\r\nThis working is exceptionally complex: identification, selective contact,\r\ntranslation, bounded manifestation and safe closure must work together.\r\n\r\n1. IDENTIFY the actual gem, its resident remainder and the existing bond\r\n   to Nora. Record which signal belongs to protection before opening.\r\n2. CONNECT through that existing bond. Preserve its attachment to Nora;\r\n   open no free-standing gate and invite no unrelated entity.\r\n3. TRANSLATE attempted sensation/gesture into visible and audible form.\r\n   Preserve gaps and errors. Filling them with expected words fabricates\r\n   an answer; apparent fluency would not establish identity or recovery.\r\n4. BOUND the manifestation to communication. Retain the soul's existing\r\n   location and exclude physical passage or displacement of another soul.\r\n5. CLOSE the added channel while leaving the protective bond intact.\r\n   Response weakens: stop. Loss of caster control: added channel closes.\r\n\r\nTonight's demonstrated execution is Gaelen's touch/Major/8 FP, maintained\r\nwith subsequent Majors. Maintaining it requires continued touch. Releasing the gem, losing consciousness, or using a Major for something else closes the added channel. No additional FP upkeep is charged. It is a research working,\r\nnot an automatic addition to Nora's castable spells. Master Conjuration\r\nis the prerequisite to attempt creation; Nora meets it now. She still\r\nmust understand and construct the operation. Somatic modifications are\r\ndistinct from original spell creation. No invented AP price, study-day\r\nquota, crafting TN, or automatic learn-on-a-roll is charged tonight.\r\nActual original-spell creation rules are not yet designed. If she wants\r\nto begin now, let her document and explain these five operations and\r\nidentify the translation/closure problem to investigate. That produces\r\nusable research, not an uncosted repeat cast or a false rescue unlock.\r\nRepeat contact would still consume her parents even after she masters it."
        },
        {
          "id": "bleeding-finale-1209:after112",
          "kind": "handout",
          "title": "Notes beside the working — begin without reopening it",
          "text": "IDENTITY: record which two stones were used and their existing attachment to Nora.\n\nOBSERVATION: describe the attempted gestures and sounds as seen. Keep gaps and repetitions; do not fill them with guessed words.\n\nTRANSLATION: mark where a gesture became a visible outline, where it appeared out of place, and where parts faded. These are errors to preserve in the record.\n\nCLOSURE: identify the added communication channel and the existing protection separately. The design must close the added channel when the response weakens or caster control is lost.\n\nNEXT QUESTION FOR THE AUGUR: how can the translated manifestation be bounded and closed without disturbing the existing bond? This asks for understanding and safer control; it does not assume that spent souls can be restored."
        },
        {
          "id": "bleeding-finale-1209:after121",
          "kind": "choices",
          "prompt": "If they examine the bond / ask the Augur about his own survival",
          "options": [
            {
              "id": "bleeding-finale-1209:after-o115",
              "label": "An available examination establishes the relationship",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after113",
                  "kind": "readAloud",
                  "tag": "GM FINDING — disclose on examination, no roll or extra contact required",
                  "paragraphs": [
                    "The protection attached to Nora and the attempted replies draw on the same finite remainder. Closing the added communication leaves the protection intact. Each attempted answer spends a remainder that does not replenish. What has already been spent cannot be restored."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:after114",
                  "kind": "gmNote",
                  "text": "This is a present finding, not something every PC secretly knew before the reveal. No invented battery percentage, remaining revival count or diagnostic test that consumes her parents."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o120",
              "label": "They ask the contacted Augur why he is different",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after116",
                  "kind": "spoken",
                  "speaker": "AUGUR",
                  "line": "My soul remained here. What they have spent is gone."
                },
                {
                  "id": "bleeding-finale-1209:after117",
                  "kind": "stop",
                  "text": "Let the players and Nora respond. He can explain that his mind continues through the College’s stone and the crystal lets them speak to him. Her parents left that cycle. No soul rescue, hidden backup, transfer to a new vessel or complete parental goodbye is possible."
                },
                {
                  "id": "bleeding-finale-1209:after118",
                  "kind": "spoken",
                  "speaker": "NORA",
                  "line": "Then help me understand what’s left."
                },
                {
                  "id": "bleeding-finale-1209:after119",
                  "kind": "gmNote",
                  "text": "A request for help now, not final acceptance or a completed conjuration arc. Her next research can happen with the living."
                }
              ]
            }
          ]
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
          "id": "bleeding-finale-1209:after122",
          "kind": "stop",
          "text": "End on the actual offer of company or next work. Record who keeps the sheet, what they observed, the question they chose, and whether the Augur was contacted. No mastery, original-spell unlock, healing refill or parental response occurs merely by finishing this page."
        },
        {
          "id": "bleeding-finale-1209:after123",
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
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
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
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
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
          "id": "bleeding-finale-1209:after138",
          "kind": "list",
          "title": "EXPLAIN THE TWO OFFERED EFFECTS BEFORE SAIJAH CHOOSES",
          "items": [
            "Talon — The Raptor’s Stoop: Spirit of the Hawk’s bonus movement can end on an enemy as an attack, once per own turn. Roll your own Agility; base6 physical damage before applicable bonuses and DR. Your normal Major and Minor remain. No FP beyond that movement’s usual cost. This is not a bonus to the next bowshot.",
            "Feather — Kyne’s Vantage: use Spirit of the Hawk to reposition to high ground; your next attack has Advantage. Existing Advantage does not add more dice.",
            "Dedicate one relic for one effect. You may decline and retain both blank relics. This offer requires actual shutdown, an ended fight, and no Talon trade to Hircine."
          ]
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
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
      "title": "14 — GEAR: the earned Razor route",
      "subtitle": "The Augur’s recording unlocks the route on either outcome. Further synthesis and materials remain.",
      "kind": "resolution",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:after124",
          "kind": "gmAlert",
          "text": "BOTH OUTCOMES: the Augur recorded and scanned the working. GEAR’s loyalty is already settled. No two-scan/sample gate, retroactive FP charge or new recruitment roll."
        },
        {
          "id": "bleeding-finale-1209:after125",
          "kind": "readAloud",
          "paragraphs": [
            "GEAR turns his lenses toward the company."
          ]
        },
        {
          "id": "bleeding-finale-1209:after126",
          "kind": "spoken",
          "speaker": "GEAR",
          "line": "The Augur recorded the working. We have the data. With more study, the Augur and I can use it to make a ritual for the soul."
        },
        {
          "id": "bleeding-finale-1209:after127",
          "kind": "readAloud",
          "tag": "GM — give the practical meaning now",
          "paragraphs": [
            "The False Dragonborn route is now open. GEAR and the Augur have the foundational recording. They need a little more data and synthesis to make a working procedure; Mehrunes’ Razor and the other requirements are still needed. The Mysterium Xarxes offers another route to obtaining the ritual."
          ]
        },
        {
          "id": "bleeding-finale-1209:after128",
          "kind": "stop",
          "text": "Let the players respond. Neither path is chosen for them. Studying a recorded procedure does not require leaving the active array intact, and no failure outcome deletes the recording."
        },
        {
          "id": "bleeding-finale-1209:after136",
          "kind": "choices",
          "prompt": "Their next practical question",
          "options": [
            {
              "id": "bleeding-finale-1209:after-o131",
              "label": "Can we do it now? / what do we still need?",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after129",
                  "kind": "spoken",
                  "speaker": "GEAR",
                  "line": "The recording is a beginning. We still have to make the procedure work."
                },
                {
                  "id": "bleeding-finale-1209:after130",
                  "kind": "gmNote",
                  "text": "Give the full requirements and costs from the handout below now. The particular extra data/synthesis sequence remains future design, not an invented fetch list. They may commit to research tonight; they cannot perform an unspecified, uncosted transformation tonight."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o133",
              "label": "They want to pursue it with him",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after132",
                  "kind": "stop",
                  "text": "Ask which actual evidence or material they entrust to him and who will join the next study with the Augur. Record that decision. He does not demand another loyalty payment, permanent ownership of the Razor, or an extra offscreen artifact."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o135",
              "label": "They decline or postpone the transformation",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after134",
                  "kind": "gmNote",
                  "text": "The route remains open and the records remain. GEAR’s agreement with Davinia was already made; declining to transform is not abandoning the promise to help investigate his makers. Keep those distinct."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:b178",
          "kind": "handout",
          "title": "The False Dragonborn — established requirements and costs",
          "text": "The ritual requires Mehrunes’ Razor, a Lorkhan-touched site and a defining aspect of self named aloud and renounced. The Augur and GEAR must synthesize their method using a little more data; the Mysterium Xarxes is another way to obtain the ritual.\n\nA completed forgery can absorb dragon souls and learn Shouts. The established costs are −2 maximum HP, −2 maximum FP, −2 Persuasion TN, +2 Intimidation TN, and Restoration healing deals 1 irreducible damage instead of healing. The named sacrifice is lost. Each Shout uses a Major, costs 0 FP and is followed by a roll on the Soul Dissonance table. Explain the terms before anyone commits."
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
          "id": "bleeding-finale-1209:after137",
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
      "id": "bleeding-finale-1209:esbern-reunion",
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
      "title": "09B — At the bronze doors: Esbern",
      "subtitle": "First physical reunion on the way out; hear the report before planning the road.",
      "kind": "conversation",
      "type": "social",
      "blocks": [
        {
          "id": "bleeding-finale-1209:after162",
          "kind": "gmNote",
          "text": "Use once when the party actually reaches him at the bronze doors, before returning through the vault to the den. If play moved him, stage this at his real position. He did not witness the fight. Skip already-played questions instead of repeating them at departure."
        },
        {
          "id": "bleeding-finale-1209:after163",
          "kind": "readAloud",
          "paragraphs": [
            "Esbern straightens beside the bronze doors. His notes are open in one hand. He looks past the first person through, counting the others."
          ]
        },
        {
          "id": "bleeding-finale-1209:after164",
          "kind": "spoken",
          "speaker": "ESBERN",
          "line": "Who needs help?"
        },
        {
          "id": "bleeding-finale-1209:after165",
          "kind": "stop",
          "text": "Name actual missing, wounded or carried people. Let the players answer and use their available help. He can offer an arm or help carry notes and ordinary gear; he has no newly granted healing power or supply stock."
        },
        {
          "id": "bleeding-finale-1209:after183",
          "kind": "choices",
          "prompt": "The ritual result he actually encounters",
          "options": [
            {
              "id": "bleeding-finale-1209:after-o170",
              "label": "They reached him before the active ritual finished",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after166",
                  "kind": "spoken",
                  "speaker": "ESBERN",
                  "line": "The note’s still going. Is anyone down there?"
                },
                {
                  "id": "bleeding-finale-1209:after167",
                  "kind": "stop",
                  "text": "Let them account for anyone left behind. Keep the existing remaining pulses, real turns, pursuit and rescues. Reaching the doors does not stop the working or grant a rest. If an ally is still attacking the array, resolve their actual last action before the pulse."
                },
                {
                  "id": "bleeding-finale-1209:after168",
                  "kind": "gmNote",
                  "text": "When the final pulse comes, use the outside-the-undercroft completion description. Do not delay this first reunion until after completion or give Esbern his prepared post-pulse hour before the pulse has happened."
                },
                {
                  "id": "bleeding-finale-1209:after169",
                  "kind": "exit",
                  "description": "Keep the live clock at its actual remainder",
                  "targetSceneId": "bleeding-finale-1209:combat"
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o175",
              "label": "The array was stopped",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after171",
                  "kind": "spoken",
                  "speaker": "ESBERN",
                  "line": "The note stopped. Was that you?"
                },
                {
                  "id": "bleeding-finale-1209:after172",
                  "kind": "stop",
                  "text": "Let them tell him what they did and what happened to Gaelen and Jasper. Do not have him congratulate a death or capture he has not heard about."
                },
                {
                  "id": "bleeding-finale-1209:after173",
                  "kind": "spoken",
                  "speaker": "ESBERN",
                  "line": "Tell me while we get them up the stairs."
                },
                {
                  "id": "bleeding-finale-1209:after174",
                  "kind": "gmNote",
                  "text": "Use his last line only if the party is moving. If they choose to sit, he stays with the report. Conversation does not move a PC or grant a completed rescue."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o182",
              "label": "The ritual completed",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after176",
                  "kind": "spoken",
                  "speaker": "ESBERN",
                  "line": "How long were you in there?"
                },
                {
                  "id": "bleeding-finale-1209:after177",
                  "kind": "stop",
                  "text": "Let the party answer before his interval. Compare their actual experience with his; do not tell a player their account is false."
                },
                {
                  "id": "bleeding-finale-1209:after178",
                  "kind": "spoken",
                  "speaker": "ESBERN",
                  "line": "An hour passed here after that last note. I thought I heard you on the stairs."
                },
                {
                  "id": "bleeding-finale-1209:after179",
                  "kind": "gmNote",
                  "text": "One hour is the prepared interval AFTER the final pulse, in addition to his earlier wait. If the party actually spent that long, do not force this into a discrepancy. Nobody passed the doors before this reunion; he reports an uncertain sound, not proof of duplicates or a new enemy. His experienced time grants no party rest, healing, aging roll or resource reset."
                },
                {
                  "id": "bleeding-finale-1209:after180",
                  "kind": "spoken",
                  "speaker": "ESBERN",
                  "line": "What happened below?"
                },
                {
                  "id": "bleeding-finale-1209:after181",
                  "kind": "stop",
                  "text": "Give them room to report the loss, compare time, show a shard, disagree or remain quiet. He cannot already diagnose all Tamriel from his notes."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:after193",
          "kind": "choices",
          "prompt": "How he takes their account",
          "options": [
            {
              "id": "bleeding-finale-1209:after-o186",
              "label": "They describe Varon’s cure and Nora’s contact",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after184",
                  "kind": "spoken",
                  "speaker": "ESBERN",
                  "line": "Were you able to keep his notes?"
                },
                {
                  "id": "bleeding-finale-1209:after185",
                  "kind": "stop",
                  "text": "They choose what to show. Saijah holds Nora’s sheet unless play changed that; the Augur/GEAR recording is separate. Esbern is a scholar who can preserve an account, not a substitute Augur who solves the parents or invents spell creation."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o189",
              "label": "They report the completed ritual and ask what it means",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after187",
                  "kind": "spoken",
                  "speaker": "ESBERN",
                  "line": "We need to compare what happened here with what people experienced below."
                },
                {
                  "id": "bleeding-finale-1209:after188",
                  "kind": "gmNote",
                  "text": "A concrete investigation direction, not an offscreen survey or certainty about distant casualties. The later Ivarstead discrepancies can supply that comparison if encountered."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o192",
              "label": "They cannot discuss it yet",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after190",
                  "kind": "spoken",
                  "speaker": "ESBERN",
                  "line": "All right. We can talk when you’re ready."
                },
                {
                  "id": "bleeding-finale-1209:after191",
                  "kind": "gmNote",
                  "text": "No immediate mission lecture or compulsory debrief. Offer practical help and let grief, treatment or silence take priority."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:after194",
          "kind": "exit",
          "description": "Through the vault and up to Mable and Balthazar",
          "targetSceneId": "bleeding-finale-1209:den-return"
        },
        {
          "id": "bleeding-finale-1209:after195",
          "kind": "exit",
          "description": "A safe pause with the company",
          "targetSceneId": "bleeding-finale-1209:aftermath"
        },
        {
          "id": "bleeding-finale-1209:after196",
          "kind": "exit",
          "description": "Their next destination, when ready",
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
      "id": "bleeding-finale-1209:den-return",
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
      "title": "09C — The upper den: Mable and Balthazar",
      "subtitle": "Recover the people and belongings they promised to bring home.",
      "kind": "conversation",
      "type": "social",
      "blocks": [
        {
          "id": "bleeding-finale-1209:after197",
          "kind": "gmNote",
          "text": "Run on actual return to the den. The known route is the bronze doors, the vault stairs and the opened threshold beneath this den. Do not make the exit require a fresh password or forget a companion because they were elsewhere on a previous page. If a live danger remains, resolve that before this safe-pause version."
        },
        {
          "id": "bleeding-finale-1209:after198",
          "kind": "readAloud",
          "paragraphs": [
            "Wind blows across the cave mouth. Balthazar lifts her head as you reach the den. Beside her is the ice casket. Mable’s name and the hoofprint are worked into its lid; the wool blanket shows beneath the ice."
          ]
        },
        {
          "id": "bleeding-finale-1209:after199",
          "kind": "gmNote",
          "text": "This is the established preserved casket, not a surprise rot or melting trap. If actual play changed its condition or location, describe that real state. No new elapsed-time roll destroys Mable’s remains offscreen."
        },
        {
          "id": "bleeding-finale-1209:after200",
          "kind": "readAloud",
          "paragraphs": [
            "Bjorn goes to the casket and lays his palm against the lid."
          ]
        },
        {
          "id": "bleeding-finale-1209:after201",
          "kind": "spoken",
          "speaker": "BJORN",
          "line": "Will it hold for the way down?"
        },
        {
          "id": "bleeding-finale-1209:after202",
          "kind": "stop",
          "text": "Address Ismara’s player if she is present; otherwise the player actually checking the preservation. Give them the established condition and let them decide what to do. No new retroactive maintenance FP or invented duration is charged for the casket. Any chosen fresh spell uses its actual rule."
        },
        {
          "id": "bleeding-finale-1209:after218",
          "kind": "choices",
          "prompt": "What the company offers",
          "options": [
            {
              "id": "bleeding-finale-1209:after-o207",
              "label": "They check, secure or help carry the casket",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after203",
                  "kind": "spoken",
                  "speaker": "BJORN",
                  "line": "Thank you. Take that side, if you can."
                },
                {
                  "id": "bleeding-finale-1209:after204",
                  "kind": "stop",
                  "text": "The players choose who takes the weight and how they secure it with the existing transport. Accessible, unopposed recovery is not a compulsory Might roll. If they propose an impossible load, explain the physical limit before calling a roll or spending resources."
                },
                {
                  "id": "bleeding-finale-1209:after205",
                  "kind": "spoken",
                  "speaker": "MILA",
                  "line": "I can take the rope."
                },
                {
                  "id": "bleeding-finale-1209:after206",
                  "kind": "gmNote",
                  "text": "She means Balthazar’s lead, which she handled before. Accepting her help does not appoint her an unaccompanied scout or guard. Let a player choose how the party travels together."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o210",
              "label": "They ask Bjorn where he wants to take her",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after208",
                  "kind": "spoken",
                  "speaker": "BJORN",
                  "line": "Home. To the marsh. We said we’d take her home."
                },
                {
                  "id": "bleeding-finale-1209:after209",
                  "kind": "stop",
                  "text": "Let the party work out how Morthal fits their real journey. He can accept a concrete safe plan and help; no new ultimatum or threat to abandon Mila is imposed. Do not complete the burial here unless they actually choose a new place with him."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o213",
              "label": "They need to postpone the long journey to Morthal",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after211",
                  "kind": "spoken",
                  "speaker": "BJORN",
                  "line": "Tell me where we’re taking her first."
                },
                {
                  "id": "bleeding-finale-1209:after212",
                  "kind": "stop",
                  "text": "Hear a practical destination and preservation/transport plan. Keep the burial owed and the remains with the company unless they deliberately arrange something else. Another vague “eventually” is a reason to keep talking, not an automatic failed loyalty check."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o217",
              "label": "They want to leave the remains behind",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after214",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Bjorn keeps his hand on the lid."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:after215",
                  "kind": "spoken",
                  "speaker": "BJORN",
                  "line": "I’m taking her with me."
                },
                {
                  "id": "bleeding-finale-1209:after216",
                  "kind": "stop",
                  "text": "Resolve their actual practical choices. Do not erase the remains, teleport him to Morthal, or declare a forced split without hearing them. This restates the promise they already made."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:after226",
          "kind": "choices",
          "prompt": "If Mila seeks a player while they prepare",
          "options": [
            {
              "id": "bleeding-finale-1209:after-o221",
              "label": "She asks Alfonso about staying together",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after219",
                  "kind": "spoken",
                  "speaker": "MILA",
                  "line": "We’re all going down together?"
                },
                {
                  "id": "bleeding-finale-1209:after220",
                  "kind": "stop",
                  "text": "Alfonso’s player answers. She has a16-year-old body and the limited life experience already established; do not revert her to an unarmored infant or resolve her fear of skooma with a narration of instant forgiveness."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o225",
              "label": "Saijah apologizes or tries to reconnect",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after222",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Mila looks at Saijah’s face, then at her satchel."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:after223",
                  "kind": "spoken",
                  "speaker": "MILA",
                  "line": "Are you going to drink it again?"
                },
                {
                  "id": "bleeding-finale-1209:after224",
                  "kind": "stop",
                  "text": "Let Saijah answer. Mila hears a concrete answer without being forced to trust it immediately. If Saijah offers space, Mila can accept it; if she offers company, ask what Mila agrees to. No hug or reconciliation is scripted for either character."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:after227",
          "kind": "stop",
          "text": "Account for everyone physically present, the casket, Balthazar, the papers and any collected rewards. Ask who needs an escort and who is leading. Their actual arrangement carries into the descent."
        },
        {
          "id": "bleeding-finale-1209:after228",
          "kind": "exit",
          "description": "Optional first safe pause: Varon’s practice",
          "targetSceneId": "bleeding-finale-1209:varon"
        },
        {
          "id": "bleeding-finale-1209:after229",
          "kind": "exit",
          "description": "Optional first safe pause: Nora’s notes",
          "targetSceneId": "bleeding-finale-1209:nora"
        },
        {
          "id": "bleeding-finale-1209:after230",
          "kind": "exit",
          "description": "Success: meet the masters if that has not happened",
          "targetSceneId": "bleeding-finale-1209:greybeards"
        },
        {
          "id": "bleeding-finale-1209:after231",
          "kind": "exit",
          "description": "Completion, if they choose the monastery: active resistance",
          "targetSceneId": "bleeding-finale-1209:greybeards-completion"
        },
        {
          "id": "bleeding-finale-1209:after232",
          "kind": "exit",
          "description": "Ready to leave the mountain’s upper approach",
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
      "id": "bleeding-finale-1209:greybeards",
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
      "title": "15 — After shutdown: the Greybeards",
      "subtitle": "Run only after successful disruption. The inner stair preserves the vault secret.",
      "kind": "resolution",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b180",
          "kind": "gmAlert",
          "text": "SUCCESS ONLY: actual shutdown. After completion use15B instead. The Greybeards stay at High Hrothgar in either outcome; use only the reward earned."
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
                },
                {
                  "id": "bleeding-finale-1209:after146",
                  "kind": "spoken",
                  "speaker": "ARNGEIR",
                  "line": "Bring the wounded up when you are ready."
                },
                {
                  "id": "bleeding-finale-1209:after147",
                  "kind": "gmNote",
                  "text": "Sanctuary and scholarship remain ongoing access, not a free rest that already happened. Use actual rest rules only if they stay. Word Wall knowledge is a research resource, not instant Shouts, Dragonborn detection or the summit reveal."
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
                },
                {
                  "id": "bleeding-finale-1209:after143",
                  "kind": "stop",
                  "text": "Hear the particular accusation before answering. Do not treat their anger as an insult check or rescind earned access."
                },
                {
                  "id": "bleeding-finale-1209:after144",
                  "kind": "spoken",
                  "speaker": "ARNGEIR",
                  "line": "Our Voices held the summit. We could not leave it."
                },
                {
                  "id": "bleeding-finale-1209:after145",
                  "kind": "gmNote",
                  "text": "The original Gate3 design establishes their ongoing defense by Voice. He is explaining the division of effort, not claiming they secretly fought beside the party or appointing himself their judge. Keep his doctrine and their disagreement intact."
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
                },
                {
                  "id": "bleeding-finale-1209:after139",
                  "kind": "readAloud",
                  "paragraphs": [
                    "Arngeir turns toward you."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:after140",
                  "kind": "spoken",
                  "speaker": "ARNGEIR",
                  "line": "What did you find?"
                },
                {
                  "id": "bleeding-finale-1209:after141",
                  "kind": "stop",
                  "text": "Let them choose the extent of disclosure. He learns only what they tell or show him. Their archaeological finds are not confiscated; his inner-stair arrival did not reveal the secret door."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:legacy:bleeding-return:b180",
              "label": "They decline and leave",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after142",
                  "kind": "spoken",
                  "speaker": "ARNGEIR",
                  "line": "You may return."
                },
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
            "Two AP each total: 1 for the defeated troll and 1 for stopping the ritual. Count each award once; subtract any AP already recorded. Sanctuary and scholarship offered. Actual collected inert shards/samples. No automatic Grimoire, graft-ring,1400gold, Razor, or ancestral armor.",
            "The Augur’s recording unlocks the False Dragonborn route either way; further data and synthesis remain; relic power only if dedicated; Hircine trade only if chosen; Jasper death only if it occurred. Preserve actual defectors, captives, and survivors.",
            "Mable’s burial remains owed. Bjorn’s old armor is at home in Windstad/Morthal, not this vault. Decide with the party how they keep the promise.",
            "The Throat is staunched; Eldergleam continues. Do not undo all temporal aging or declare the province healed. Varon’s actual cure and chosen future are recorded in V1/V2; do not reset his pain after treatment. Valerius’s Ring hears what Orion hears; record actual disclosures, not private events outside earshot."
          ]
        },
        {
          "id": "bleeding-finale-1209:after148",
          "kind": "exit",
          "description": "If they have not yet met him on the way out: Esbern at the bronze doors",
          "targetSceneId": "bleeding-finale-1209:esbern-reunion"
        },
        {
          "id": "bleeding-finale-1209:after149",
          "kind": "exit",
          "description": "Collect the casket and mare before leaving",
          "targetSceneId": "bleeding-finale-1209:den-return"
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
      "id": "bleeding-finale-1209:greybeards-completion",
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
      "title": "15B — Completion: High Hrothgar remains",
      "subtitle": "Only if the party actually returns to the monastery. No evacuation.",
      "kind": "conversation",
      "type": "social",
      "blocks": [
        {
          "id": "bleeding-finale-1209:b285",
          "kind": "gmAlert",
          "text": "The Greybeards remain at High Hrothgar. Paarthurnax remains on the Throat; do not relocate, kill or prematurely reveal him. This is a new prepared response to completion, not a record that the party visited. Preserve any different condition actually established through play."
        },
        {
          "id": "bleeding-finale-1209:b286",
          "kind": "readAloud",
          "paragraphs": [
            "Voices carry through the open inner door. The masters kneel facing the stone, speaking in measured turns. Dust lifts from a seam in the floor. At the next word it settles.",
            "Arngeir braces one hand against the floor and rises. The others continue."
          ]
        },
        {
          "id": "bleeding-finale-1209:b287",
          "kind": "gmNote",
          "text": "GM TRUTH: their Thu’um reshapes reality. They are actively resisting the Tower’s fall here, maintaining the monastery and their place on the mountain against the disorder. This is why they can remain. Their work does not undo the completed corruption or repair time across Tamriel. Keep the Voice directed into that work, not a casual greeting shouted at visitors. Do not invent Shout names, a new player-usable containment spell, automatic immunity, or an extra countdown."
        },
        {
          "id": "bleeding-finale-1209:b288",
          "kind": "spoken",
          "speaker": "ARNGEIR",
          "line": "Tell me what happened below."
        },
        {
          "id": "bleeding-finale-1209:b289",
          "kind": "stop",
          "text": "Hear the party’s account. If this is their first reunion with these witnesses, let them report the outcome rather than having Arngeir know who did what."
        },
        {
          "id": "bleeding-finale-1209:b290",
          "kind": "spoken",
          "speaker": "ARNGEIR",
          "line": "We are holding this place together. The words must continue."
        },
        {
          "id": "bleeding-finale-1209:b291",
          "kind": "stop",
          "text": "Give the players their next action: seek aid, ask about the mountain, accuse him, rest, or leave. He does not demand that they defend their choices to earn basic conversation."
        },
        {
          "id": "bleeding-finale-1209:b301",
          "kind": "choices",
          "prompt": "Questions and practical requests",
          "options": [
            {
              "id": "bleeding-finale-1209:o294",
              "label": "They ask the masters to evacuate",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b292",
                  "kind": "spoken",
                  "speaker": "ARNGEIR",
                  "line": "Our Voices can resist it here. We will remain."
                },
                {
                  "id": "bleeding-finale-1209:b293",
                  "kind": "gmNote",
                  "text": "They are the people equipped to resist a Tower’s fall, not helpless evacuees. No evacuation quest, substitute monastery, transport of Paarthurnax or new mechanical containment ritual. Their continued work preserves High Hrothgar and the later summit route."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o297",
              "label": "They ask whether it can be repaired",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b295",
                  "kind": "spoken",
                  "speaker": "ARNGEIR",
                  "line": "We can resist what it is doing. Tell me what you saw when it changed."
                },
                {
                  "id": "bleeding-finale-1209:b296",
                  "kind": "stop",
                  "text": "Their observations matter. Resistance and local stability are real; they are not a claim that the Tower is repaired. He can hear and preserve the report; no instant global cure, free Word, or unresearched repair quest is invented tonight."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:o300",
              "label": "They need somewhere to tend the wounded",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:b298",
                  "kind": "spoken",
                  "speaker": "ARNGEIR",
                  "line": "Bring them inside."
                },
                {
                  "id": "bleeding-finale-1209:b299",
                  "kind": "gmNote",
                  "text": "Ordinary shelter and a place to use their actual supplies. No victory bow, ceremonial Way-of-the-Voice admission, free scholar reward, automatic healing or resource reset. Use rest only if they actually take it under the existing rules."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:after159",
          "kind": "choices",
          "prompt": "If they press the implication of the Voice",
          "options": [
            {
              "id": "bleeding-finale-1209:after-o152",
              "label": "Why can you resist this when others cannot?",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after150",
                  "kind": "spoken",
                  "speaker": "ARNGEIR",
                  "line": "The Voice shapes the world. We are holding it to its shape here."
                },
                {
                  "id": "bleeding-finale-1209:after151",
                  "kind": "stop",
                  "text": "Let them observe the measured turns of speech and settling dust already described. This is reality manipulation, not a ward that merely keeps debris off the roof. Local resistance does not undo the global consequence."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o155",
              "label": "Can you do the same for the rest of Tamriel?",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after153",
                  "kind": "spoken",
                  "speaker": "ARNGEIR",
                  "line": "We are holding this mountain. The disturbance reaches beyond us."
                },
                {
                  "id": "bleeding-finale-1209:after154",
                  "kind": "gmNote",
                  "text": "No newly guaranteed cure, global dome or mobile protection is promised. They remain the people equipped to resist a Tower’s fall. The party can bring observations and ask for study without receiving an instant solution."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o158",
              "label": "The party blames them or asks them to come down and fight",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after156",
                  "kind": "spoken",
                  "speaker": "ARNGEIR",
                  "line": "If we go, our work here stops."
                },
                {
                  "id": "bleeding-finale-1209:after157",
                  "kind": "stop",
                  "text": "Hear the player’s answer. No doctrinal scolding, punishment roll, forced apology or evacuation follows. He remains at High Hrothgar."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:after160",
          "kind": "exit",
          "description": "Collect the casket and mare",
          "targetSceneId": "bleeding-finale-1209:den-return"
        },
        {
          "id": "bleeding-finale-1209:after161",
          "kind": "exit",
          "description": "Ready for the descent",
          "targetSceneId": "bleeding-finale-1209:close"
        },
        {
          "id": "bleeding-finale-1209:b302",
          "kind": "exit",
          "description": "Return to companions and belongings",
          "targetSceneId": "bleeding-finale-1209:aftermath"
        },
        {
          "id": "bleeding-finale-1209:b303",
          "kind": "exit",
          "description": "Esbern and the chosen road",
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
      "id": "bleeding-finale-1209:close",
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
      "title": "16 — Before the descent: what they are carrying forward",
      "subtitle": "Their next destination and present arrangements. The session does not end here automatically.",
      "kind": "resolution",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:after233",
          "kind": "gmNote",
          "text": "Run when the company actually prepares to leave the upper mountain, after their chosen care and collection. If they stay at High Hrothgar, hear that decision instead. Esbern’s first reunion belongs at the bronze doors (09B); do not replay its report or elapsed hour here."
        },
        {
          "id": "bleeding-finale-1209:after234",
          "kind": "readAloud",
          "paragraphs": [
            "Esbern gathers his notes and tightens the strap around them."
          ]
        },
        {
          "id": "bleeding-finale-1209:after235",
          "kind": "spoken",
          "speaker": "ESBERN",
          "line": "Where are we going when we reach the foot of the mountain?"
        },
        {
          "id": "bleeding-finale-1209:after236",
          "kind": "stop",
          "text": "The players answer. They can prioritize burial, rest, urgent obligations, research or the Dragonstone. This page establishes their intention; it does not walk them to Ivarstead or end the session."
        },
        {
          "id": "bleeding-finale-1209:after237",
          "kind": "spoken",
          "speaker": "ESBERN",
          "line": "I still need the Dragonstone. Without that map, I’m guessing at graves."
        },
        {
          "id": "bleeding-finale-1209:after247",
          "kind": "choices",
          "prompt": "Their answer to the continuing objective",
          "options": [
            {
              "id": "bleeding-finale-1209:after-o240",
              "label": "They intend to go to Bleak Falls",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after238",
                  "kind": "spoken",
                  "speaker": "ESBERN",
                  "line": "Bring back the stone. I’ll work from that."
                },
                {
                  "id": "bleeding-finale-1209:after239",
                  "kind": "gmNote",
                  "text": "Record their intention, not an adventure already completed. No invented deadline or loss of the Dragonstone is attached. Supplies, burial and care remain practical matters for their route."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o243",
              "label": "They have another urgent destination first",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after241",
                  "kind": "spoken",
                  "speaker": "ESBERN",
                  "line": "All right. Keep the stone in mind."
                },
                {
                  "id": "bleeding-finale-1209:after242",
                  "kind": "stop",
                  "text": "Let them name the urgency and make the plan. The Dragonstone remains a story objective. Do not introduce an unresearched new courier or force a second choice gate on this page."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:after-o246",
              "label": "They are not ready to decide",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:after244",
                  "kind": "spoken",
                  "speaker": "ESBERN",
                  "line": "Then let’s get everyone somewhere they can rest."
                },
                {
                  "id": "bleeding-finale-1209:after245",
                  "kind": "gmNote",
                  "text": "They choose where. This is an invitation to a practical next step, not an automatic long rest or compulsory inn stay."
                }
              ]
            }
          ]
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
            "THE CAMPAIGN FORK: The Augur’s recording unlocks the False Dragonborn route in either outcome; GEAR and the Augur still need a little more data and synthesis, or the party can pursue the Mysterium Xarxes; Razor, site, sacrifice and costs remain. Bjorn’s unexplained changes continue to support the other path without confirming him here. Neither route is selected tonight by prep.",
            "STRATEGIC THREAD: Esbern still needs the Dragonstone. Bleak Falls leads back toward Alduin’s Wall / Sky Haven and the campaign’s dragon investigation. Burial, rest, companion care and other obligations are real competing priorities; his request does not pick the next adventure.",
            "REWARD PRIORITY: the broad gate outline mentions a Word of Power. The detailed module Scene23 and current runsheet specify sanctuary, scholarship and Word Wall locations instead of an instant Shout. Use that specific reward here; do not invent a new Word or a Dragonborn recognition ceremony."
          ]
        },
        {
          "id": "bleeding-finale-1209:after248",
          "kind": "list",
          "title": "BEFORE THE DESCENT — ASK AND RECORD",
          "items": [
            "Who travels beside whom? Who leads Balthazar, carries or secures Mable’s casket, and helps anyone injured? Use their actual chosen arrangement.",
            "Who holds Nora’s working and the observations? Who carries each collected Tempo shard on completion? Was Saijah’s dedication actually chosen on success?",
            "Varon’s cure and3 total Minors persist. Record Stage0/practice and stay/leave/open. Keep an unresolved farewell for an actual safe pause; do not remove him invisibly.",
            "Restore the exact resources and outstanding conditions as they are, with troll1 AP plus shutdown1 AP counted once. An end to initiative is not a rest."
          ]
        },
        {
          "id": "bleeding-finale-1209:b187",
          "kind": "list",
          "title": "SAVE THE ACTUAL ENDING",
          "items": [
            "Ritual: disrupted / completed / still active at voluntary stop; final shared HP and elapsed full cycles. No claim that the combat ended merely because a transcript ended.",
            "Gaelen and Jasper: alive/dead/escaped/captured; actual keeper survivors; actual deaths and rescues. No automatic return of a dead NPC.",
            "Each sheet: current HP/FP, needles, paralysis and other conditions, spent powers/absorptions/potions, active substances, actual aging. Use the existing save/export; do not press Reset encounter.",
            "Varon: permanent cure, 3 total Minors, Stage 0/practice earned, stay/leave/open and how the company treated him. Nora: working holder, Augur contact, observed findings, next research promise; no invented parent rescue.",
            "False Dragonborn route unlocked by the Augur’s recording in either outcome; record remaining data and synthesis work, or the Mysterium Xarxes route. Saijah: altar dedication/trade only if actually chosen. AP total per player: 1 on failure (troll), 2 on success (troll + stopped ritual). Count each award once and subtract AP already recorded; collected loot only.",
            "Mable/Balthazar/Mila and all companions accounted for. Burial promise, rest location, player-chosen next intention. New prep is not entered as played canon."
          ]
        },
        {
          "id": "bleeding-finale-1209:after249",
          "kind": "gmAlert",
          "text": "DESCENT HANDOFF: individual introspection remains a separate writing pass. The GM permits narrated PC feelings for that descent sequence only. Scene17 supplies the choice gate AFTER the party actually descends; its link does not narrate the journey, grant a rest, or require arriving at an intact inn. If tonight stops before that, preserve their actual position."
        },
        {
          "id": "bleeding-finale-1209:after250",
          "kind": "exit",
          "description": "Return to a companion or practical need",
          "targetSceneId": "bleeding-finale-1209:aftermath"
        },
        {
          "id": "bleeding-finale-1209:after251",
          "kind": "exit",
          "description": "Recover the casket and mare if still outstanding",
          "targetSceneId": "bleeding-finale-1209:den-return"
        },
        {
          "id": "bleeding-finale-1209:after252",
          "kind": "exit",
          "description": "After playing the descent: the next Three Fires at the first road stop",
          "targetSceneId": "bleeding-finale-1209:three-fires"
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
      "id": "bleeding-finale-1209:three-fires",
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
      "title": "17 — At the foot: three messages",
      "subtitle": "Deliver every essential hook openly before asking for a destination.",
      "kind": "conversation",
      "type": "social",
      "blocks": [
        {
          "id": "bleeding-finale-1209:gate1",
          "kind": "gmNote",
          "text": "WHEN: after the actual descent, at the first road stop near Ivarstead. The party left their crystal cart in the stable; let them deal with its actual condition and the surviving townspeople before a road decision. Chapter26 leaves the inn barricaded and its residents endangered, not a functioning safe tavern. Do not restore the town, revive residents, or pronounce unseen deaths to stage this scene. If they bypass the village, meet the courier at their next real road stop. If they remain at High Hrothgar, defer delivery until actual contact with a messenger."
        },
        {
          "id": "bleeding-finale-1209:gate2",
          "kind": "gmNote",
          "text": "NEW DELIVERY PREP: one ordinary travelling courier, Nord, carries two circulated appeals and a sealed letter for Davinia. The appeals are road-post notices meant to reach armed help and mages, not letters whose senders somehow knew the party was in a secret vault. The personal letter was routed toward the Lanterns’ last reported road, Ivarstead. The courier has stayed below the mountain and knows nothing of the ritual, its outcome, or the vault. Play the meeting as a road encounter, not three messengers materializing together."
        },
        {
          "id": "bleeding-finale-1209:gate3",
          "kind": "readAloud",
          "paragraphs": [
            "A courier lowers a leather satchel onto the ground and pulls out a bundle of folded papers. Two sheets have been copied in several hands. A third is sealed, with Davinia’s name across the front."
          ]
        },
        {
          "id": "bleeding-finale-1209:gate4",
          "kind": "spoken",
          "speaker": "COURIER — Nord",
          "line": "Are you the Obsidian Lanterns? I have a letter for Davinia. And these are going to anyone who can help."
        },
        {
          "id": "bleeding-finale-1209:gate5",
          "kind": "stop",
          "text": "Let a player answer and choose whether to take the papers. No delivery fee, recognition roll, arrest, or forced disclosure of Esbern. If they conceal their identity, the public appeals are still offered; the personal letter can be delivered privately after the addressee identifies herself. Do not open or confiscate a PC’s letter for them."
        },
        {
          "id": "bleeding-finale-1209:gate6",
          "kind": "readAloud",
          "paragraphs": [
            "The courier opens the first copied sheet."
          ]
        },
        {
          "id": "bleeding-finale-1209:gate7",
          "kind": "spoken",
          "speaker": "COURIER — Nord",
          "line": "Markarth is asking for fighters. An army of dead men is coming against the city. The gate watch says they need help holding the approach."
        },
        {
          "id": "bleeding-finale-1209:gate8",
          "kind": "handout",
          "title": "READ ALOUD — circulated appeal from Markarth’s gate watch",
          "text": "To those who can carry arms: Markarth needs help. Armed dead are advancing against the city. Bring fighters, healers, and supplies to the gates. Ask for the watch officer and report what you have seen on the roads. The gates were held when this dispatch left us."
        },
        {
          "id": "bleeding-finale-1209:gate9",
          "kind": "stop",
          "text": "Pause for the players’ first reaction. The concrete job is to reach Markarth and help defend the city. The report establishes an active siege threat, not a city already lost. No check is required to receive the location, danger, or request."
        },
        {
          "id": "bleeding-finale-1209:gate10",
          "kind": "readAloud",
          "paragraphs": [
            "The second sheet has the College of Winterhold written across its heading."
          ]
        },
        {
          "id": "bleeding-finale-1209:gate11",
          "kind": "spoken",
          "speaker": "COURIER — Nord",
          "line": "This one asks for mages. The College is restricting entry. They’re having disturbances around the Eye of Magnus, and someone inside is asking for outside help."
        },
        {
          "id": "bleeding-finale-1209:gate12",
          "kind": "handout",
          "title": "READ ALOUD — an apprentice’s copied appeal",
          "text": "To mages who can reach Winterhold: please come to the College. Entry is being restricted. Ancano is interfering, and the disturbances around the Eye of Magnus are getting worse. We need someone from outside to find what is happening. Come to the College bridge and ask to speak with the mages inside. Send help before the restrictions become a complete closure. — An apprentice of the College of Winterhold"
        },
        {
          "id": "bleeding-finale-1209:gate13",
          "kind": "stop",
          "text": "Give Nora’s companions and the players room to respond. This is evidence of a crisis to investigate. The apprentice does not know Sildonia’s identity, her Seed, or the hidden plan; do not read those secrets aloud. Ancano’s interference and the Dawn infiltration are distinct, not a newly invented alliance."
        },
        {
          "id": "bleeding-finale-1209:gate21",
          "kind": "choices",
          "prompt": "The personal letter — preserve the recipient’s control",
          "options": [
            {
              "id": "bleeding-finale-1209:gate-o17",
              "label": "Davinia / her current controller accepts and opens it",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:gate14",
                  "kind": "readAloud",
                  "paragraphs": [
                    "The letter is signed Valerius Caelus."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:gate15",
                  "kind": "handout",
                  "title": "FOR DAVINIA’S PLAYER — Valerius’s summons",
                  "text": "Davinia,\n\nYou will be at the Blue Palace, in Solitude, by the eighth of Sun’s Height. Bring Orion. We have matters to settle before my coronation.\n\nValerius Caelus"
                },
                {
                  "id": "bleeding-finale-1209:gate16",
                  "kind": "stop",
                  "text": "Give this text privately if the player wants privacy. She chooses what to share and how to answer. This repeats the existing preparation’s date; it does not establish how many days remain or claim that every prior audience line was spoken at the table. Do not tell the rest of the party the letter’s contents against her decision."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:gate-o20",
              "label": "They refuse it / the recipient keeps it sealed",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:gate18",
                  "kind": "spoken",
                  "speaker": "COURIER — Nord",
                  "line": "It’s from Valerius Caelus. For Davinia, at the Blue Palace in Solitude."
                },
                {
                  "id": "bleeding-finale-1209:gate19",
                  "kind": "stop",
                  "text": "That spoken delivery instruction supplies the destination and sender without forcing the seal or revealing private terms. The unopened letter remains available. Refusal neither accepts his terms nor triggers instant punishment. If they decline possession altogether, record that rather than putting it in a satchel invisibly."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:gate22",
          "kind": "gmNote",
          "text": "Say this plainly if the private letter remains private: “The third lead is Valerius calling Davinia to Solitude. Its terms are hers to disclose.” All three destinations are now available to the table without forcing private information into public speech."
        },
        {
          "id": "bleeding-finale-1209:gate32",
          "kind": "choices",
          "prompt": "If they question the courier",
          "options": [
            {
              "id": "bleeding-finale-1209:gate-o25",
              "label": "How did you find us? / did you climb?",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:gate23",
                  "kind": "spoken",
                  "speaker": "COURIER — Nord",
                  "line": "I was sent toward Ivarstead. I’ve stayed below the mountain."
                },
                {
                  "id": "bleeding-finale-1209:gate24",
                  "kind": "gmNote",
                  "text": "A normal route inquiry, not supernatural tracking. No knowledge of the secret door, exact party positions, private conversations, or current ritual result."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:gate-o28",
              "label": "How fresh is this? / who is responsible?",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:gate26",
                  "kind": "spoken",
                  "speaker": "COURIER — Nord",
                  "line": "I carried the papers. I haven’t seen either place myself."
                },
                {
                  "id": "bleeding-finale-1209:gate27",
                  "kind": "gmNote",
                  "text": "Distinguish dispatch from eyewitness. No invented casualty figures, exact army strength, travel-day deadline, or hidden villain’s name. The date on Valerius’s letter is the established eighth of Sun’s Height; compare it to the actual campaign calendar, not today’s real date. If time broke, dates and transit intervals warrant verification; they do not make the threats disappear."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:gate-o31",
              "label": "Can you carry a reply?",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:gate29",
                  "kind": "spoken",
                  "speaker": "COURIER — Nord",
                  "line": "Write the name and where it needs to go."
                },
                {
                  "id": "bleeding-finale-1209:gate30",
                  "kind": "stop",
                  "text": "Let them compose the actual reply and choose its recipient. Carrying a letter grants no guaranteed immediate arrival, audience, truce, reinforcements or resolution of a distant crisis. Record what is sent; no invented fee gates tonight’s decision."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:gate33",
          "kind": "card",
          "title": "GM TRUTH — what is behind these reports, not information the courier possesses",
          "items": [
            "MARKARTH: Otar the Mad’s draugr siege; the Namira coven gives Alfonso a separate personal lead in the Reach. The dispatch neither identifies Otar nor exposes the coven. Discover those through the selected adventure.",
            "WINTERHOLD: Sildonia the Chanter is a covert visiting researcher, targeting the Eye with the Seed of Unraveling. Ancano’s separate Thalmor interference supplies cover. Do not announce her identity, give the Eye to the party, or assert the College is already in the Deadlands.",
            "SOLITUDE: Valerius wants the Caelus claim and political control, with the Jagged Crown part of his ambitions. He does not learn the Crown’s Namira nature through this letter. His actual prior audience and what Ismara disclosed remain whatever play established. No new enthrallment of Elisif or completed coronation is declared here.",
            "These arrivals activate the next planned Rising Tides gate; they are authored future preparation, not proof the events happened before the current fight. Mountain success/failure does not silently resolve these independent threats."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:gate34",
          "kind": "exit",
          "description": "All three messages delivered: the fourth road and the choice",
          "targetSceneId": "bleeding-finale-1209:next-road"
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
      "id": "bleeding-finale-1209:next-road",
      "moduleId": "bleeding-return:finale-2026-12-09:three-fires",
      "title": "18 — Three Fires, and the Dragonstone",
      "subtitle": "Let them make an informed next-road choice. Save their answer, not an unplayed adventure.",
      "kind": "resolution",
      "type": "set-piece",
      "blocks": [
        {
          "id": "bleeding-finale-1209:gate35",
          "kind": "gmNote",
          "text": "Run after the three reports, once immediate shelter, wounds, residents and transport have been addressed. Do not bury the decision under unrelated NPC scenes. All three hooks were delivered in17; repeat their gist freely if distracted play interrupted them. If Esbern is still concealed, deliver his line privately to a present PC rather than making him expose himself to the courier."
        },
        {
          "id": "bleeding-finale-1209:gate36",
          "kind": "readAloud",
          "paragraphs": [
            "The two appeals lie beside the map. Markarth is west. Winterhold is on the northern coast. Solitude lies farther to the northwest."
          ]
        },
        {
          "id": "bleeding-finale-1209:gate37",
          "kind": "spoken",
          "speaker": "ESBERN",
          "line": "I still need the Dragonstone from Bleak Falls Barrow. Bring it back, and I can start mapping the dragon graves."
        },
        {
          "id": "bleeding-finale-1209:gate38",
          "kind": "readAloud",
          "tag": "GM — state the available choice plainly",
          "paragraphs": [
            "You have three new calls for help: the siege at Markarth, the trouble at the College, and Valerius’s summons to Solitude. Bleak Falls Barrow is still available as a fourth road, to recover the Dragonstone for Esbern.",
            "You can also answer a letter, make arrangements for Mable, seek shelter, or propose another plan. What do you want to do next?"
          ]
        },
        {
          "id": "bleeding-finale-1209:gate39",
          "kind": "stop",
          "text": "Hear each player. Their current resources, wounds, Mable’s burial, Varon’s actual decision, and promises to Nora remain part of the plan. Esbern’s commission is continuing, not a new expiry timer. Do not force a four-button vote or settle a divided group for them."
        },
        {
          "id": "bleeding-finale-1209:gate55",
          "kind": "choices",
          "prompt": "The road they actually choose",
          "options": [
            {
              "id": "bleeding-finale-1209:gate-o42",
              "label": "Markarth — The Siege of the Reach",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:gate40",
                  "kind": "readAloud",
                  "tag": "GM — confirm the practical objective",
                  "paragraphs": [
                    "Your next destination is Markarth. The appeal asks you to reach the gates, contact the watch officer, and help hold the city against the dead."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:gate41",
                  "kind": "stop",
                  "text": "Ask who prepares the route, what reply they send, and how they handle supplies, the casket and their companions. Record MARKARTH. End tonight on that real commitment; this gate does not contain the siege adventure or narrate an automatic safe arrival."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:gate-o45",
              "label": "Winterhold — The Silent Academy",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:gate43",
                  "kind": "readAloud",
                  "tag": "GM — confirm the practical objective",
                  "paragraphs": [
                    "Your next destination is the College of Winterhold. The appeal asks you to reach the bridge, make contact, and investigate what is happening around the Eye of Magnus."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:gate44",
                  "kind": "stop",
                  "text": "Let them choose whom to contact, whether to use the Augur if available, and what evidence or preparations to bring. Nora may participate; neither her mastery nor accepting the appeal solves the crisis. Record WINTERHOLD, and any actual remote contact separately. No forced seizure of the Eye or revelation of the infiltrator."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:gate-o48",
              "label": "Solitude — The Blood of a Prince",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:gate46",
                  "kind": "readAloud",
                  "tag": "GM — confirm the practical objective",
                  "paragraphs": [
                    "Your next destination is Solitude. The summons points to the Blue Palace. You decide whether you are answering it, investigating it, or approaching on your own terms."
                  ]
                },
                {
                  "id": "bleeding-finale-1209:gate47",
                  "kind": "stop",
                  "text": "Ask Davinia’s current controller and Orion what they disclose and intend. Record SOLITUDE and their plan. Agreement to travel is not consent to enthrallment, marriage, surrender of a Crown, or a Vampire Lord transformation. Check the eighth of Sun’s Height against the actual calendar; invent no replacement ultimatum or instant punishment."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:gate-o51",
              "label": "Bleak Falls — the continuing Dragonstone commission",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:gate49",
                  "kind": "spoken",
                  "speaker": "ESBERN",
                  "line": "Bring me the stone. Keep it whole."
                },
                {
                  "id": "bleeding-finale-1209:gate50",
                  "kind": "stop",
                  "text": "Record BLEAK FALLS and the route toward Riverwood/barrow. Preserve Esbern’s actual escort or staying arrangement. There is no new automatic theft, expiry, despair/death, or main-quest cancellation for taking another road first. The new crises remain live; choosing the stone is not secretly choosing to lose it."
                }
              ]
            },
            {
              "id": "bleeding-finale-1209:gate-o54",
              "label": "Rest, burial, replies, split plans, or another destination",
              "blocks": [
                {
                  "id": "bleeding-finale-1209:gate52",
                  "kind": "stop",
                  "text": "Ask for the actual first destination and practical arrangements. Record the choice in their words. The appeals remain known. A pause to care for someone is not an automatic ignored-fire catastrophe; a split party is not teleported between cities. Prepare the actual journeys and any allies they contact."
                },
                {
                  "id": "bleeding-finale-1209:gate53",
                  "kind": "gmNote",
                  "text": "If they ask whether Krusp can help: a real message/request can be sent. Do not grant instant acceptance or invent a new report about Danica’s condition. Their existing contact, location and injuries must be preserved. The GM’s offscreen assignment is separate from information the Lanterns receive."
                }
              ]
            }
          ]
        },
        {
          "id": "bleeding-finale-1209:gate56",
          "kind": "card",
          "title": "GM ONLY — consequence handoff",
          "items": [
            "This is the next triage gate: party chooses; Krusp’s actual available team can take another; an unattended crisis can escalate. Record assignments before advancing them. Do not read the hidden matrix or promise the players every city survives until they get there.",
            "Roadmap outcomes to prepare, not already-played news: unattended Markarth can fall and its silver mines be seized; the College infiltration can corrupt the Eye and advance the Unmaking; Valerius can consolidate control of Solitude. No casualty, enthrallment, injury or city fall is applied just for selecting a button.",
            "Krusp’s roadmap intervention costs are source planning, not a completed event: Reach defense breaks his sword; College intervention blinds Celestine; the Solitude investigation reveals the vampire court and repels him. Reconcile his actual roster and prior attrition before using any cost. Never retroactively move the True Wardens out of an established job.",
            "If Bleak Falls is chosen as the fourth road, do not pretend it extinguishes one of the three new fires. Record which new crisis receives available outside aid and which remain unattended, then prepare their escalation deliberately. Do not fabricate a fresh precise deadline tonight.",
            "Real-world weeks do not advance fictional weeks. If the Tower ritual completed, time is uneven: use actual observed/report intervals and keep each faction’s goals distinct. A letter’s uncertainty invites verification, not a retroactive automatic loss."
          ],
          "open": false
        },
        {
          "id": "bleeding-finale-1209:gate57",
          "kind": "list",
          "title": "SAVE BEFORE ENDING",
          "items": [
            "Chosen destination, first practical stop, route and who travels together. The decision earns no new AP or automatic rest.",
            "Which reports were delivered; who holds each paper; whether Davinia opened/shared the private letter; actual replies sent and recipients.",
            "Actual ritual outcome and persistent injuries/resources; Mable’s casket and Balthazar; the crystal cart’s actual recovery; Nora’s notes and Varon’s decision.",
            "Unchosen threats remain preparation until their actual offscreen developments are resolved. Next session opens on the road/scene the players really chose."
          ]
        },
        {
          "id": "bleeding-finale-1209:gate58",
          "kind": "exit",
          "description": "Reread a message / answer questions",
          "targetSceneId": "bleeding-finale-1209:three-fires"
        },
        {
          "id": "bleeding-finale-1209:gate59",
          "kind": "exit",
          "description": "End after the actual decision and saves. Prepare the chosen adventure; no forced departure cutscene."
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
