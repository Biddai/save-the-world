/************************************* 
 * Peduks_Laser_Online_Training Test *
 *************************************/


// store info about the experiment session:
let expName = 'peduks_laser_online_training';  // from the Builder filename that created this script
let expInfo = {
    'participant': '000',
    'visit': ["1", "2"],
    'session': ["1", "2", "3"],
    'order': ["1", "2", "3", "4"],
};

// Start code blocks for 'Before Experiment'

function diff(arr) {
  const result = [];
  for (let i = 0; i < arr.length - 1; i++) {
    result.push(arr[i + 1] - arr[i]);
  }
  return result;
}

// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([0,0,0]),
  units: 'height',
  waitBlanking: true
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); }, flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(checkRefRateRoutineBegin());
flowScheduler.add(checkRefRateRoutineEachFrame());
flowScheduler.add(checkRefRateRoutineEnd());
flowScheduler.add(welcomeRoutineBegin());
flowScheduler.add(welcomeRoutineEachFrame());
flowScheduler.add(welcomeRoutineEnd());
flowScheduler.add(practiceMoveRoutineBegin());
flowScheduler.add(practiceMoveRoutineEachFrame());
flowScheduler.add(practiceMoveRoutineEnd());
flowScheduler.add(rewardRoutineBegin());
flowScheduler.add(rewardRoutineEachFrame());
flowScheduler.add(rewardRoutineEnd());
flowScheduler.add(moveCostRoutineBegin());
flowScheduler.add(moveCostRoutineEachFrame());
flowScheduler.add(moveCostRoutineEnd());
flowScheduler.add(startRoutineBegin());
flowScheduler.add(startRoutineEachFrame());
flowScheduler.add(startRoutineEnd());
const blocksLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(blocksLoopBegin(blocksLoopScheduler));
flowScheduler.add(blocksLoopScheduler);
flowScheduler.add(blocksLoopEnd);
flowScheduler.add(expEndTextRoutineBegin());
flowScheduler.add(expEndTextRoutineEachFrame());
flowScheduler.add(expEndTextRoutineEnd());
flowScheduler.add(quitPsychoJS, '', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, '', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    {'name': 'sequences/peduks_onlineTrain_v4_order3/session_s2_onlineTrain_v4.csv', 'path': 'sequences/peduks_onlineTrain_v4_order3/session_s2_onlineTrain_v4.csv'},
    {'name': 'images/radioactive3.png', 'path': 'images/radioactive3.png'},
    {'name': 'images/radioactive4.png', 'path': 'images/radioactive4.png'},
    {'name': 'sequences/onlineTrain_v4_block11.csv', 'path': 'sequences/onlineTrain_v4_block11.csv'},
    {'name': 'sequences/onlineTrain_v4_block12.csv', 'path': 'sequences/onlineTrain_v4_block12.csv'},
    {'name': 'images/earth.png', 'path': 'images/earth.png'},
    {'name': 'sequences/peduks_onlineTrain_v4_order1/session_s2_onlineTrain_v4.csv', 'path': 'sequences/peduks_onlineTrain_v4_order1/session_s2_onlineTrain_v4.csv'},
    {'name': 'sequences/peduks_onlineTrain_v4_order2/session_s3_onlineTrain_v4.csv', 'path': 'sequences/peduks_onlineTrain_v4_order2/session_s3_onlineTrain_v4.csv'},
    {'name': 'sequences/onlineTrain_v4_block6.csv', 'path': 'sequences/onlineTrain_v4_block6.csv'},
    {'name': 'sequences/onlineTrain_v4_block3.csv', 'path': 'sequences/onlineTrain_v4_block3.csv'},
    {'name': 'images/radioactive_colours.png', 'path': 'images/radioactive_colours.png'},
    {'name': 'images/visit2/radioactive2.png', 'path': 'images/visit2/radioactive2.png'},
    {'name': 'sequences/onlineTrain_v4_block5.csv', 'path': 'sequences/onlineTrain_v4_block5.csv'},
    {'name': 'images/reward_bar_red_3.png', 'path': 'images/reward_bar_red_3.png'},
    {'name': 'images/radioactive1.png', 'path': 'images/radioactive1.png'},
    {'name': 'sequences/peduks_onlineTrain_v4_order4/session_s3_onlineTrain_v4.csv', 'path': 'sequences/peduks_onlineTrain_v4_order4/session_s3_onlineTrain_v4.csv'},
    {'name': 'sequences/peduks_onlineTrain_v4_order1/session_s3_onlineTrain_v4.csv', 'path': 'sequences/peduks_onlineTrain_v4_order1/session_s3_onlineTrain_v4.csv'},
    {'name': 'sequences/practice_v3_block3.csv', 'path': 'sequences/practice_v3_block3.csv'},
    {'name': 'images/visit1/radioactive3.png', 'path': 'images/visit1/radioactive3.png'},
    {'name': 'images/visit1/radioactive2.png', 'path': 'images/visit1/radioactive2.png'},
    {'name': 'sequences/peduks_onlineTrain_v4_order2/session_s1_onlineTrain_v4.csv', 'path': 'sequences/peduks_onlineTrain_v4_order2/session_s1_onlineTrain_v4.csv'},
    {'name': 'sequences/onlineTrain_v4_block10.csv', 'path': 'sequences/onlineTrain_v4_block10.csv'},
    {'name': 'images/reward_bar_red_2.png', 'path': 'images/reward_bar_red_2.png'},
    {'name': 'sequences/peduks_onlineTrain_v4_order1/session_s1_onlineTrain_v4.csv', 'path': 'sequences/peduks_onlineTrain_v4_order1/session_s1_onlineTrain_v4.csv'},
    {'name': 'sequences/onlineTrain_v4_block8.csv', 'path': 'sequences/onlineTrain_v4_block8.csv'},
    {'name': 'images/visit1/radioactive4.png', 'path': 'images/visit1/radioactive4.png'},
    {'name': 'sequences/onlineTrain_v4_block7.csv', 'path': 'sequences/onlineTrain_v4_block7.csv'},
    {'name': 'images/visit2/radioactive3.png', 'path': 'images/visit2/radioactive3.png'},
    {'name': 'images/visit2/radioactive1.png', 'path': 'images/visit2/radioactive1.png'},
    {'name': 'images/key_mapping.png', 'path': 'images/key_mapping.png'},
    {'name': 'sequences/onlineTrain_v4_block2.csv', 'path': 'sequences/onlineTrain_v4_block2.csv'},
    {'name': 'sequences/onlineTrain_v4_block4.csv', 'path': 'sequences/onlineTrain_v4_block4.csv'},
    {'name': 'sequences/practice_v3_block2.csv', 'path': 'sequences/practice_v3_block2.csv'},
    {'name': 'images/visit1/radioactive1.png', 'path': 'images/visit1/radioactive1.png'},
    {'name': 'sequences/onlineTrain_v4_block1.csv', 'path': 'sequences/onlineTrain_v4_block1.csv'},
    {'name': 'sequences/practice_v3_block1.csv', 'path': 'sequences/practice_v3_block1.csv'},
    {'name': 'sequences/peduks_onlineTrain_v4_order3/session_s1_onlineTrain_v4.csv', 'path': 'sequences/peduks_onlineTrain_v4_order3/session_s1_onlineTrain_v4.csv'},
    {'name': 'sequences/practice_v3_block4.csv', 'path': 'sequences/practice_v3_block4.csv'},
    {'name': 'sequences/onlineTrain_v4_block9.csv', 'path': 'sequences/onlineTrain_v4_block9.csv'},
    {'name': 'images/radioactive2.png', 'path': 'images/radioactive2.png'},
    {'name': 'images/visit2/radioactive4.png', 'path': 'images/visit2/radioactive4.png'},
    {'name': 'sequences/peduks_onlineTrain_v4_order4/session_s2_onlineTrain_v4.csv', 'path': 'sequences/peduks_onlineTrain_v4_order4/session_s2_onlineTrain_v4.csv'},
    {'name': 'sequences/peduks_onlineTrain_v4_order4/session_s1_onlineTrain_v4.csv', 'path': 'sequences/peduks_onlineTrain_v4_order4/session_s1_onlineTrain_v4.csv'},
    {'name': 'sequences/peduks_onlineTrain_v4_order2/session_s2_onlineTrain_v4.csv', 'path': 'sequences/peduks_onlineTrain_v4_order2/session_s2_onlineTrain_v4.csv'},
    {'name': 'sequences/peduks_onlineTrain_v4_order3/session_s3_onlineTrain_v4.csv', 'path': 'sequences/peduks_onlineTrain_v4_order3/session_s3_onlineTrain_v4.csv'}
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.EXP);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2022.2.5';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  psychoJS.setRedirectUrls('https://hook.eu2.make.com/q4cbby0x3ukcm6exvzemmlrosb42szqv', '');


  
  psychoJS.experiment.dataFileName = (("." + "/") + `log/${"sub"}-${expInfo["participant"]}_${"vis"}-${expInfo["visit"]}_${"ses"}-${expInfo["session"]}_${"task-laser_type-onlineTrain"}_${expInfo["date"]}`);


  return Scheduler.Event.NEXT;
}


var checkRefRateClock;
var refRate;
var refRateErrorMsg;
var welcomeClock;
var kb;
var key_list_LR_released;
var key_list_LR;
var key_list_UD;
var key_name;
var keys_move;
var key_right;
var key_left;
var ROTATION_SPEED;
var CIRCLE_RADIUS;
var SHIELD_GROWTH_SPEED;
var minShieldDegrees;
var maxShieldDegrees;
var training_loop_count;
var target_orientation;
var shieldDegrees;
var pi_val;
var e;
var shieldRadians;
var shieldWidth;
var shieldHeight;
var rad_range_X;
var rad_range_Y;
var shieldX;
var shieldY;
var shieldCoordsPrelim;
var shieldCoords;
var shieldRotation;
var red_bar_length;
var wins;
var bar_length;
var bar_position;
var totalReward_tot;
var reward_change_colour;
var totalReward_text;
var progress_bar_length;
var progress_bar_position;
var lossFactor;
var text_instructions_1;
var key_resp_i1;
var practiceMoveClock;
var shield_move;
var shield_centre_move;
var shield_bg_short_move;
var radioactive_move;
var text_move;
var key_mapping;
var text_advance_move;
var key_resp_move;
var rewardClock;
var reward_bar_image;
var text_reward;
var text_reward_2;
var key_resp_reward;
var moveCostClock;
var text_reward_3;
var key_resp_reward_2;
var startClock;
var text_pracStart;
var key_resp_pracStart;
var trialN;
var blockN;
var blockStartTextClock;
var imageRoot;
var srcImgRoot;
var stabInfo;
var stochInfo;
var radioactive_block_source;
var text_2;
var blockStart_text;
var sourceInfo_text;
var key_resp_blockStart;
var trialClock;
var totalPenalty;
var MAX_JUMP_SIZE;
var earth_background;
var harmless_area;
var shield;
var shield_centre;
var shield_bg_short;
var laser;
var laser_long;
var radioactive;
var reward_bar_red;
var reward_bar;
var progress_bar_edge;
var progress_bar;
var reward_text_top;
var reward_text_bottom;
var start_text;
var end_text;
var blockEndTextClock;
var blockEnd_text;
var textPause;
var reward_text;
var textContinue;
var key_resp_blockEnd;
var text_punish;
var expEndTextClock;
var textEndExp;
var finalReward_text;
var expEnd_space;
var text_penaltyfinal;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "checkRefRate"
  checkRefRateClock = new util.Clock();
  
  // refresh rate
  refRate = psychoJS.window.getActualFrameRate();
  console.log("refRate = ", refRate)
  refRateErrorMsg = new visual.TextStim({
    win: psychoJS.window,
    name: 'refRateErrorMsg',
    text: 'Oh no! Your monitor refresh rate setting is currently incompatiable with this task.\n\nPlease close this window, and set your monitor refresh rate to 60Hz. Then, return to this task.',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.08)], height: 0.03,  wrapWidth: 1.5, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "welcome"
  welcomeClock = new util.Clock();
  // Run 'Begin Experiment' code from code_begin
  kb = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  key_list_LR_released = [];
  key_list_LR = [];
  key_list_UD = [];
  key_name = "";
  
  
  keys_move = ["k", "d"];
  key_right = "k";
  key_left = "d";
  
  ROTATION_SPEED = 1;
  CIRCLE_RADIUS = 3;
  SHIELD_GROWTH_SPEED = 20;
  minShieldDegrees = 20;
  maxShieldDegrees = 60;
  training_loop_count = (-1);
  target_orientation = 0;
  shieldDegrees = 40;
  pi_val = 3.14159265359;
  e = 2.718281828459045;
  shieldRadians = ((shieldDegrees * pi_val) / 180);
  shieldWidth = ((Math.sin(shieldRadians)*CIRCLE_RADIUS)*1.5);
  shieldHeight = ((Math.cos(shieldRadians)*CIRCLE_RADIUS)*1.5);
  
  rad_range_X = [];
  for (var i, _pj_c = 0, _pj_a = util.range(1, ((20 * 2) + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
      i = _pj_a[_pj_c];
      rad_range_X.push(((- shieldRadians) + ((shieldRadians / 20) * (i - 1))));
  }
  rad_range_Y = [];
  for (var i, _pj_c = 0, _pj_a = util.range(1, ((20 * 2) + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
      i = _pj_a[_pj_c];
      rad_range_Y.push(((- shieldRadians) + ((shieldRadians / 20) * (i - 1))));
  }
  shieldX = function () {
      var _pj_a = [], _pj_b = rad_range_X;
      for (var _pj_c = 0, _pj_d = _pj_b.length; (_pj_c < _pj_d); _pj_c += 1) {
          var shieldRadians_i = _pj_b[_pj_c];
          _pj_a.push(((Math.sin(shieldRadians_i) * CIRCLE_RADIUS) * 1.1));
      }
      return _pj_a;
  }
  .call(this);
  shieldY = function () {
      var _pj_a = [], _pj_b = rad_range_Y;
      for (var _pj_c = 0, _pj_d = _pj_b.length; (_pj_c < _pj_d); _pj_c += 1) {
          var shieldRadians_i = _pj_b[_pj_c];
          _pj_a.push(((Math.cos(shieldRadians_i) * CIRCLE_RADIUS) * 1.1));
      }
      return _pj_a;
  }
  .call(this);
  
  shieldX.unshift(0);
  shieldY.unshift(0);
  
  shieldCoordsPrelim = [shieldX, shieldY];
  shieldCoords = shieldCoordsPrelim[0].map((_, colIndex) => shieldCoordsPrelim.map(row => row[colIndex]));
  
  shieldRotation = 360;
  //saveData = [["blockID", "currentFrame", "laserRotation", "shieldRotation", "shieldDegrees", "currentHit", "totalReward", "sendTrigger", "triggerValue", "trueMean", "trueVariance", "volatility"]];
  //saveFilename = ((("savedData_" + expInfo["participant"].toString()) + expInfo["session"].toString()) + ".csv");
  red_bar_length = 0;
  wins = 0;
  if ((wins === 0)) {
      bar_length = 0.5;
      bar_position = -0.05;
      totalReward_tot = 0;
      reward_change_colour = [1, (- 1), (- 1)];
  } else {
      bar_length = 0.25;
      totalReward_tot = 0;
      reward_change_colour = [(- 1), (- 1), 1];
  }
  psychoJS.window.mouseVisible = false;
  totalReward_text = "";
  progress_bar_length = 0;
  progress_bar_position = -0.4;
  lossFactor = 0.003;
  text_instructions_1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_instructions_1',
    text: 'Welcome to the save-the-world game, where you protect our planet Earth by shielding it from harmful radiation.\n\nA quick reminder: you will see different sources which emit radioactive beams, and your goal is to catch as many beams as you can using the shield. \n\nPress any key to continue.',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.08)], height: 0.04,  wrapWidth: 1.5, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  key_resp_i1 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "practiceMove"
  practiceMoveClock = new util.Clock();
  shield_move = new visual.Polygon ({
    win: psychoJS.window, name: 'shield_move', 
    edges: 4, size:[0.053, 0.053],
    ori: 1.0, pos: [0, (- 0.025)],
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color([0, 0, 0]),
    fillColor: new util.Color('white'),
    opacity: undefined, depth: -1, interpolate: true,
  });
  
  shield_centre_move = new visual.Polygon ({
    win: psychoJS.window, name: 'shield_centre_move', 
    edges: 4, size:[1.0, 1.0],
    ori: 1.0, pos: [0, 0],
    lineWidth: 3.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('blue'),
    fillColor: new util.Color('blue'),
    opacity: undefined, depth: -2, interpolate: true,
  });
  
  shield_bg_short_move = new visual.Polygon ({
    win: psychoJS.window, name: 'shield_bg_short_move', 
    edges: 4, size:[0.048, 0.048],
    ori: 1.0, pos: [0, (- 0.025)],
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    opacity: undefined, depth: -3, interpolate: true,
  });
  
  radioactive_move = new visual.ImageStim({
    win : psychoJS.window,
    name : 'radioactive_move', units : undefined, 
    image : 'images/radioactive1.png', mask : undefined,
    ori : 0.0, pos : [0, (- 0.025)], size : [0.1, 0.1],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  text_move = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_move',
    text: 'Reminder: To move the shield around, you can use the "D" and "K" keys on your keyboard. Press "D" to move the shield COUNTER-CLOCKWISE and "K" to move it CLOCKWISE.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.3], height: 0.04,  wrapWidth: 1.5, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -5.0 
  });
  
  key_mapping = new visual.ImageStim({
    win : psychoJS.window,
    name : 'key_mapping', units : undefined, 
    image : 'images/key_mapping.png', mask : undefined,
    ori : 0.0, pos : [0, (- 0.29)], size : [0.25, 0.15],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -6.0 
  });
  text_advance_move = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_advance_move',
    text: 'If you have understood how to move the shield, \npress the SPACE bar to advance to the next screen.',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], height: 0.04,  wrapWidth: 1.5, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -7.0 
  });
  
  key_resp_move = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "reward"
  rewardClock = new util.Clock();
  reward_bar_image = new visual.ImageStim({
    win : psychoJS.window,
    name : 'reward_bar_image', units : undefined, 
    image : 'images/reward_bar_red_3.png', mask : undefined,
    ori : 0.0, pos : [0.7, (- 0.05)], size : [0.13, 0.6],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : 0.0 
  });
  text_reward = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_reward',
    text: 'Reminder: In every block, your reward for saving the world from a radiation source starts off at £1. The more radiation beams that hit Earth, the more reward you will lose.\n',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.3], height: 0.04,  wrapWidth: 1.1, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  text_reward_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_reward_2',
    text: 'On the right of the screen, you will see a bar that reflects your current total reward. Catch as many radiocactive beams with your shield as you can to prevent the bar from going down.\n\n[Press SPACE to continue]',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.15)], height: 0.04,  wrapWidth: 1.1, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  key_resp_reward = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "moveCost"
  moveCostClock = new util.Clock();
  text_reward_3 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_reward_3',
    text: 'Note: Moving your shield also costs energy. From the total reward you gain in each block, we will therefore subtract a penalty based on how much you moved your shield during a given block.\n\nYou should therefore try to find a good position for your shield to catch as many beams as possible, and quickly adjust your position when the direction of the beams changes. Rather than moving around constantly, try to only move your shield when you are certain that a different position would be better at that moment.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], height: 0.04,  wrapWidth: 1.5, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_reward_2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "start"
  startClock = new util.Clock();
  text_pracStart = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_pracStart',
    text: 'You will now play 1 session of the save-the-world game. This session will have 4 blocks. Each block lasts 3 minutes. \n\nPress SPACE when you are ready to begin!',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.0], height: 0.04,  wrapWidth: 1.5, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_pracStart = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Run 'Begin Experiment' code from trialCounter
  trialN = 0;
  blockN = 0;
  
  // Initialize components for Routine "blockStartText"
  blockStartTextClock = new util.Clock();
  imageRoot = 'images/'
  srcImgRoot = imageRoot + 'visit' + String(expInfo['visit']) + '/'
  
  
  // initiate variables for text about source information
  stabInfo = '';
  stochInfo = '';
  radioactive_block_source = new visual.ImageStim({
    win : psychoJS.window,
    name : 'radioactive_block_source', units : undefined, 
    image : undefined, mask : undefined,
    ori : 0.0, pos : [0, (- 0.025)], size : [0.1, 0.1],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  text_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_2',
    text: "New substance ahead:\n\n\n\n\n\n\n\n\n\n[Press SPACE if you're ready to start]",
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.15)], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  blockStart_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'blockStart_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.35], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -3.0 
  });
  
  sourceInfo_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'sourceInfo_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.28)], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -4.0 
  });
  
  key_resp_blockStart = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "trial"
  trialClock = new util.Clock();
  totalReward_tot = 0; // initialise total rewards
  totalPenalty = 0;
  
  MAX_JUMP_SIZE = 300
  
  earth_background = new visual.ImageStim({
    win : psychoJS.window,
    name : 'earth_background', units : undefined, 
    image : 'images/earth.png', mask : undefined,
    ori : 0.0, pos : [0, 0], size : [0.75, 0.75],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  harmless_area = new visual.Polygon({
    win: psychoJS.window, name: 'harmless_area', 
    edges: 100, size:[0.32, 0.32],
    ori: 0.0, pos: [0, (- 0.025)],
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color([0, 0, 0]),
    fillColor: new util.Color([0, 0, 0]),
    opacity: undefined, depth: -2, interpolate: true,
  });
  
  shield = new visual.Polygon ({
    win: psychoJS.window, name: 'shield', 
    edges: 4, size:[0.053, 0.053],
    ori: 1.0, pos: [0, (- 0.025)],
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    opacity: undefined, depth: -3, interpolate: true,
  });
  
  shield_centre = new visual.Polygon ({
    win: psychoJS.window, name: 'shield_centre', 
    edges: 4, size:[0.048, 0.048],
    ori: 1.0, pos: [0, (- 0.025)],
    lineWidth: 3.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('blue'),
    fillColor: new util.Color('blue'),
    opacity: undefined, depth: -4, interpolate: true,
  });
  
  shield_bg_short = new visual.Polygon ({
    win: psychoJS.window, name: 'shield_bg_short', 
    edges: 4, size:[0.048, 0.048],
    ori: 1.0, pos: [0, (- 0.025)],
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    opacity: undefined, depth: -5, interpolate: true,
  });
  
  laser = new visual.Polygon ({
    win: psychoJS.window, name: 'laser', 
    edges: 4, size:[1.0, 1.0],
    ori: 1.0, pos: [0, 0],
    lineWidth: 10.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('red'),
    fillColor: new util.Color('red'),
    opacity: undefined, depth: -6, interpolate: true,
  });
  
  laser_long = new visual.Polygon ({
    win: psychoJS.window, name: 'laser_long', 
    edges: 4, size:[1.0, 1.0],
    ori: 1.0, pos: [0, 0],
    lineWidth: 10.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('red'),
    fillColor: new util.Color('red'),
    opacity: 1.0, depth: -7, interpolate: true,
  });
  
  radioactive = new visual.ImageStim({
    win : psychoJS.window,
    name : 'radioactive', units : undefined, 
    image : undefined, mask : undefined,
    ori : 0.0, pos : [0, (- 0.025)], size : [0.1, 0.1],
    color : new util.Color([1, 1, 1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -8.0 
  });
  reward_bar_red = new visual.Rect ({
    win: psychoJS.window, name: 'reward_bar_red', 
    width: [1.0, 1.0][0], height: [1.0, 1.0][1],
    ori: 0.0, pos: [0, 0],
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('white'),
    fillColor: new util.Color('white'),
    opacity: 1.0, depth: -9, interpolate: true,
  });
  
  reward_bar = new visual.Rect ({
    win: psychoJS.window, name: 'reward_bar', 
    width: [1.0, 1.0][0], height: [1.0, 1.0][1],
    ori: 0.0, pos: [0, 0],
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('blue'),
    fillColor: new util.Color('blue'),
    opacity: undefined, depth: -10, interpolate: true,
  });
  
  progress_bar_edge = new visual.Rect ({
    win: psychoJS.window, name: 'progress_bar_edge', 
    width: [1.0, 1.0][0], height: [1.0, 1.0][1],
    ori: 0.0, pos: [0, (- 0.45)],
    lineWidth: 2.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('green'),
    fillColor: new util.Color([0, 0, 0]),
    opacity: undefined, depth: -11, interpolate: true,
  });
  
  progress_bar = new visual.Rect ({
    win: psychoJS.window, name: 'progress_bar', 
    width: [1.0, 1.0][0], height: [1.0, 1.0][1],
    ori: 0.0, pos: [0, 0],
    lineWidth: 1.0, 
    colorSpace: 'rgb',
    lineColor: new util.Color('green'),
    fillColor: new util.Color('green'),
    opacity: undefined, depth: -12, interpolate: true,
  });
  
  reward_text_top = new visual.TextStim({
    win: psychoJS.window,
    name: 'reward_text_top',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0.6, 0.25], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -13.0 
  });
  
  reward_text_bottom = new visual.TextStim({
    win: psychoJS.window,
    name: 'reward_text_bottom',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0.6, (- 0.35)], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -14.0 
  });
  
  start_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'start_text',
    text: 'Start',
    font: 'Arial',
    units: undefined, 
    pos: [(- 0.47), (- 0.45)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -15.0 
  });
  
  end_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'end_text',
    text: 'End',
    font: 'Arial',
    units: undefined, 
    pos: [0.47, (- 0.45)], height: 0.04,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -16.0 
  });
  
  // Initialize components for Routine "blockEndText"
  blockEndTextClock = new util.Clock();
  // Run 'Begin Experiment' code from code_blockEnd
  blockEnd_text = "";
  
  
  textPause = new visual.TextStim({
    win: psychoJS.window,
    name: 'textPause',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.3], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  reward_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'reward_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  textContinue = new visual.TextStim({
    win: psychoJS.window,
    name: 'textContinue',
    text: '[Press SPACE to continue]',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.43)], height: 0.05,  wrapWidth: 1.5, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -3.0 
  });
  
  key_resp_blockEnd = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_punish = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_punish',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.25)], height: 0.05,  wrapWidth: 1.6, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -5.0 
  });
  
  // Initialize components for Routine "expEndText"
  expEndTextClock = new util.Clock();
  textEndExp = new visual.TextStim({
    win: psychoJS.window,
    name: 'textEndExp',
    text: "Congratulations, you have finished today's session of the save-the-world game.\n\n\n\n\n\n\n\n\n\nTo complete the task, please press SPACE and wait until you receive a message to close the window.\n\nThank you for your participation! \n",
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.05)], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  finalReward_text = new visual.TextStim({
    win: psychoJS.window,
    name: 'finalReward_text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.15], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -2.0 
  });
  
  expEnd_space = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  text_penaltyfinal = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_penaltyfinal',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.1)], height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -4.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var refreshMsgDur;
var checkRefRateComponents;
function checkRefRateRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'checkRefRate' ---
    t = 0;
    checkRefRateClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    // if refresh rate over 70 or under 50, configure settings for refresh rate error
    
    if (refRate > 70 || refRate < 50){
        refreshMsgDur = 10000
    } else {
        refreshMsgDur = 0 // skip this routine
    }
    // keep track of which components have finished
    checkRefRateComponents = [];
    checkRefRateComponents.push(refRateErrorMsg);
    
    checkRefRateComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function checkRefRateRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'checkRefRate' ---
    // get current time
    t = checkRefRateClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    if (refRate <= 70 && refRate >= 50){
        continueRoutine = false // skip this routine if refresh rate is okay
    }
    
    // *refRateErrorMsg* updates
    if (t >= 0.0 && refRateErrorMsg.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      refRateErrorMsg.tStart = t;  // (not accounting for frame time here)
      refRateErrorMsg.frameNStart = frameN;  // exact frame index
      
      refRateErrorMsg.setAutoDraw(true);
    }

    frameRemains = 0.0 + refreshMsgDur - psychoJS.window.monitorFramePeriod * 0.75;  // most of one frame period left
    if (refRateErrorMsg.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      refRateErrorMsg.setAutoDraw(false);
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    checkRefRateComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function checkRefRateRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'checkRefRate' ---
    checkRefRateComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    // if refresh rate over 70 or under 50, stop the task after message is shown
    
    if (refRate > 70 || refRate < 50){
        psychoJS.quit()
    }
    
    
    // the Routine "checkRefRate" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var order;
var session;
var visit;
var sessionFileName;
var _key_resp_i1_allKeys;
var welcomeComponents;
function welcomeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'welcome' ---
    t = 0;
    welcomeClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    order = expInfo['order']
    session = expInfo['session']
    visit = expInfo['visit']
    
    // define the block/session file depending on participant parameters
    sessionFileName = "sequences/peduks_onlineTrain_v4_order" + order + "/session_s" + session + "_onlineTrain_v4.csv"
    
    console.log(sessionFileName)
    key_resp_i1.keys = undefined;
    key_resp_i1.rt = undefined;
    _key_resp_i1_allKeys = [];
    // keep track of which components have finished
    welcomeComponents = [];
    welcomeComponents.push(text_instructions_1);
    welcomeComponents.push(key_resp_i1);
    
    welcomeComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function welcomeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'welcome' ---
    // get current time
    t = welcomeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_instructions_1* updates
    if (t >= 0.0 && text_instructions_1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_instructions_1.tStart = t;  // (not accounting for frame time here)
      text_instructions_1.frameNStart = frameN;  // exact frame index
      
      text_instructions_1.setAutoDraw(true);
    }

    
    // *key_resp_i1* updates
    if (t >= 0.0 && key_resp_i1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_i1.tStart = t;  // (not accounting for frame time here)
      key_resp_i1.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_i1.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_i1.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_i1.clearEvents(); });
    }

    if (key_resp_i1.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_i1.getKeys({keyList: [], waitRelease: false});
      _key_resp_i1_allKeys = _key_resp_i1_allKeys.concat(theseKeys);
      if (_key_resp_i1_allKeys.length > 0) {
        key_resp_i1.keys = _key_resp_i1_allKeys[_key_resp_i1_allKeys.length - 1].name;  // just the last key pressed
        key_resp_i1.rt = _key_resp_i1_allKeys[_key_resp_i1_allKeys.length - 1].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    welcomeComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function welcomeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'welcome' ---
    welcomeComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_i1.corr, level);
    }
    psychoJS.experiment.addData('key_resp_i1.keys', key_resp_i1.keys);
    if (typeof key_resp_i1.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_i1.rt', key_resp_i1.rt);
        routineTimer.reset();
        }
    
    key_resp_i1.stop();
    // the Routine "welcome" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_move_allKeys;
var practiceMoveComponents;
function practiceMoveRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'practiceMove' ---
    t = 0;
    practiceMoveClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_move
    shieldRotation = 0;
    
    kb.clock.reset();
    kb.start();
    kb.clearEvents();
    shield_centre_move.setPos([0, (- 0.025)]);
    shield_centre_move.setSize([0.053, 0.053]);
    key_resp_move.keys = undefined;
    key_resp_move.rt = undefined;
    _key_resp_move_allKeys = [];
    // keep track of which components have finished
    practiceMoveComponents = [];
    practiceMoveComponents.push(shield_move);
    practiceMoveComponents.push(shield_centre_move);
    practiceMoveComponents.push(shield_bg_short_move);
    practiceMoveComponents.push(radioactive_move);
    practiceMoveComponents.push(text_move);
    practiceMoveComponents.push(key_mapping);
    practiceMoveComponents.push(text_advance_move);
    practiceMoveComponents.push(key_resp_move);
    
    practiceMoveComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var key_duration;
function practiceMoveRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'practiceMove' ---
    // get current time
    t = practiceMoveClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from code_move
    radioactive_move.setAutoDraw(false)
    radioactive_move.setAutoDraw(true)
    
    let keys_LR_released = kb.getKeys({keyList: keys_move, waitRelease: true, clear: true});
    
    if (keys_LR_released.length > 0)
    {
        let keys_LR = kb.getKeys({keyList: keys_move, waitRelease: false, clear: true});
        if (keys_LR.length > 0)
        {
            key_name = keys_LR[keys_LR.length - 1].name;
            key_duration = keys_LR[keys_LR.length - 1].duration;
            if(key_name === key_right && key_duration == undefined)
            {
                 shieldRotation += ROTATION_SPEED;
            }
            else if(key_name === key_left && key_duration == undefined)
            {
                 shieldRotation -= ROTATION_SPEED;
            }
        }
    }
    else
    {
        let keys_LR = kb.getKeys({keyList: keys_move, waitRelease: false, clear: false});
        if (keys_LR.length > 0)
        {
            key_name = keys_LR[keys_LR.length - 1].name;
            key_duration = keys_LR[keys_LR.length - 1].duration;
            if(key_name === key_right && key_duration == undefined)
            {
                 shieldRotation += ROTATION_SPEED;
            }
            else if(key_name === key_left && key_duration == undefined)
            {
                 shieldRotation -= ROTATION_SPEED;
            }
        }
    }
    
    // *shield_move* updates
    if (t >= 0 && shield_move.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shield_move.tStart = t;  // (not accounting for frame time here)
      shield_move.frameNStart = frameN;  // exact frame index
      
      shield_move.setAutoDraw(true);
    }

    
    if (shield_move.status === PsychoJS.Status.STARTED){ // only update if being drawn
      shield_move.setOri(shieldRotation, false);
      shield_move.setVertices(shieldCoords, false);
    }
    
    // *shield_centre_move* updates
    if (t >= 0 && shield_centre_move.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shield_centre_move.tStart = t;  // (not accounting for frame time here)
      shield_centre_move.frameNStart = frameN;  // exact frame index
      
      shield_centre_move.setAutoDraw(true);
    }

    
    if (shield_centre_move.status === PsychoJS.Status.STARTED){ // only update if being drawn
      shield_centre_move.setOri(shieldRotation, false);
      shield_centre_move.setVertices([[0, 0], [0, (CIRCLE_RADIUS * 1.1)]], false);
    }
    
    // *shield_bg_short_move* updates
    if (t >= 0 && shield_bg_short_move.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shield_bg_short_move.tStart = t;  // (not accounting for frame time here)
      shield_bg_short_move.frameNStart = frameN;  // exact frame index
      
      shield_bg_short_move.setAutoDraw(true);
    }

    
    if (shield_bg_short_move.status === PsychoJS.Status.STARTED){ // only update if being drawn
      shield_bg_short_move.setFillColor(new util.Color([0, 0, 0]), false);
      shield_bg_short_move.setOri(shieldRotation, false);
      shield_bg_short_move.setVertices(shieldCoords, false);
      shield_bg_short_move.setLineColor(new util.Color([0, 0, 0]), false);
    }
    
    // *radioactive_move* updates
    if (t >= 0 && radioactive_move.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      radioactive_move.tStart = t;  // (not accounting for frame time here)
      radioactive_move.frameNStart = frameN;  // exact frame index
      
      radioactive_move.setAutoDraw(true);
    }

    
    // *text_move* updates
    if (t >= 0.0 && text_move.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_move.tStart = t;  // (not accounting for frame time here)
      text_move.frameNStart = frameN;  // exact frame index
      
      text_move.setAutoDraw(true);
    }

    
    // *key_mapping* updates
    if (t >= 0 && key_mapping.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_mapping.tStart = t;  // (not accounting for frame time here)
      key_mapping.frameNStart = frameN;  // exact frame index
      
      key_mapping.setAutoDraw(true);
    }

    
    // *text_advance_move* updates
    if (t >= 0.0 && text_advance_move.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_advance_move.tStart = t;  // (not accounting for frame time here)
      text_advance_move.frameNStart = frameN;  // exact frame index
      
      text_advance_move.setAutoDraw(true);
    }

    
    // *key_resp_move* updates
    if (t >= 0.0 && key_resp_move.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_move.tStart = t;  // (not accounting for frame time here)
      key_resp_move.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_move.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_move.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_move.clearEvents(); });
    }

    if (key_resp_move.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_move.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_move_allKeys = _key_resp_move_allKeys.concat(theseKeys);
      if (_key_resp_move_allKeys.length > 0) {
        key_resp_move.keys = _key_resp_move_allKeys[_key_resp_move_allKeys.length - 1].name;  // just the last key pressed
        key_resp_move.rt = _key_resp_move_allKeys[_key_resp_move_allKeys.length - 1].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    practiceMoveComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function practiceMoveRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'practiceMove' ---
    practiceMoveComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_move.corr, level);
    }
    psychoJS.experiment.addData('key_resp_move.keys', key_resp_move.keys);
    if (typeof key_resp_move.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_move.rt', key_resp_move.rt);
        routineTimer.reset();
        }
    
    key_resp_move.stop();
    // the Routine "practiceMove" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_reward_allKeys;
var rewardComponents;
function rewardRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'reward' ---
    t = 0;
    rewardClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    key_resp_reward.keys = undefined;
    key_resp_reward.rt = undefined;
    _key_resp_reward_allKeys = [];
    // keep track of which components have finished
    rewardComponents = [];
    rewardComponents.push(reward_bar_image);
    rewardComponents.push(text_reward);
    rewardComponents.push(text_reward_2);
    rewardComponents.push(key_resp_reward);
    
    rewardComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function rewardRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'reward' ---
    // get current time
    t = rewardClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *reward_bar_image* updates
    if (t >= 0.0 && reward_bar_image.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      reward_bar_image.tStart = t;  // (not accounting for frame time here)
      reward_bar_image.frameNStart = frameN;  // exact frame index
      
      reward_bar_image.setAutoDraw(true);
    }

    
    // *text_reward* updates
    if (t >= 0.0 && text_reward.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_reward.tStart = t;  // (not accounting for frame time here)
      text_reward.frameNStart = frameN;  // exact frame index
      
      text_reward.setAutoDraw(true);
    }

    
    // *text_reward_2* updates
    if (t >= 0.0 && text_reward_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_reward_2.tStart = t;  // (not accounting for frame time here)
      text_reward_2.frameNStart = frameN;  // exact frame index
      
      text_reward_2.setAutoDraw(true);
    }

    
    // *key_resp_reward* updates
    if (t >= 0.0 && key_resp_reward.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_reward.tStart = t;  // (not accounting for frame time here)
      key_resp_reward.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_reward.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_reward.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_reward.clearEvents(); });
    }

    if (key_resp_reward.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_reward.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_reward_allKeys = _key_resp_reward_allKeys.concat(theseKeys);
      if (_key_resp_reward_allKeys.length > 0) {
        key_resp_reward.keys = _key_resp_reward_allKeys[_key_resp_reward_allKeys.length - 1].name;  // just the last key pressed
        key_resp_reward.rt = _key_resp_reward_allKeys[_key_resp_reward_allKeys.length - 1].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    rewardComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function rewardRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'reward' ---
    rewardComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_reward.corr, level);
    }
    psychoJS.experiment.addData('key_resp_reward.keys', key_resp_reward.keys);
    if (typeof key_resp_reward.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_reward.rt', key_resp_reward.rt);
        routineTimer.reset();
        }
    
    key_resp_reward.stop();
    // the Routine "reward" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_reward_2_allKeys;
var moveCostComponents;
function moveCostRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'moveCost' ---
    t = 0;
    moveCostClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    key_resp_reward_2.keys = undefined;
    key_resp_reward_2.rt = undefined;
    _key_resp_reward_2_allKeys = [];
    // keep track of which components have finished
    moveCostComponents = [];
    moveCostComponents.push(text_reward_3);
    moveCostComponents.push(key_resp_reward_2);
    
    moveCostComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function moveCostRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'moveCost' ---
    // get current time
    t = moveCostClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_reward_3* updates
    if (t >= 0.0 && text_reward_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_reward_3.tStart = t;  // (not accounting for frame time here)
      text_reward_3.frameNStart = frameN;  // exact frame index
      
      text_reward_3.setAutoDraw(true);
    }

    
    // *key_resp_reward_2* updates
    if (t >= 0.0 && key_resp_reward_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_reward_2.tStart = t;  // (not accounting for frame time here)
      key_resp_reward_2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_reward_2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_reward_2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_reward_2.clearEvents(); });
    }

    if (key_resp_reward_2.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_reward_2.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_reward_2_allKeys = _key_resp_reward_2_allKeys.concat(theseKeys);
      if (_key_resp_reward_2_allKeys.length > 0) {
        key_resp_reward_2.keys = _key_resp_reward_2_allKeys[_key_resp_reward_2_allKeys.length - 1].name;  // just the last key pressed
        key_resp_reward_2.rt = _key_resp_reward_2_allKeys[_key_resp_reward_2_allKeys.length - 1].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    moveCostComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function moveCostRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'moveCost' ---
    moveCostComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_reward_2.corr, level);
    }
    psychoJS.experiment.addData('key_resp_reward_2.keys', key_resp_reward_2.keys);
    if (typeof key_resp_reward_2.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_reward_2.rt', key_resp_reward_2.rt);
        routineTimer.reset();
        }
    
    key_resp_reward_2.stop();
    // the Routine "moveCost" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _key_resp_pracStart_allKeys;
var startComponents;
function startRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'start' ---
    t = 0;
    startClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    key_resp_pracStart.keys = undefined;
    key_resp_pracStart.rt = undefined;
    _key_resp_pracStart_allKeys = [];
    // keep track of which components have finished
    startComponents = [];
    startComponents.push(text_pracStart);
    startComponents.push(key_resp_pracStart);
    
    startComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function startRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'start' ---
    // get current time
    t = startClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_pracStart* updates
    if (t >= 0.0 && text_pracStart.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_pracStart.tStart = t;  // (not accounting for frame time here)
      text_pracStart.frameNStart = frameN;  // exact frame index
      
      text_pracStart.setAutoDraw(true);
    }

    
    // *key_resp_pracStart* updates
    if (t >= 0.0 && key_resp_pracStart.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_pracStart.tStart = t;  // (not accounting for frame time here)
      key_resp_pracStart.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_pracStart.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_pracStart.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_pracStart.clearEvents(); });
    }

    if (key_resp_pracStart.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_pracStart.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_pracStart_allKeys = _key_resp_pracStart_allKeys.concat(theseKeys);
      if (_key_resp_pracStart_allKeys.length > 0) {
        key_resp_pracStart.keys = _key_resp_pracStart_allKeys[_key_resp_pracStart_allKeys.length - 1].name;  // just the last key pressed
        key_resp_pracStart.rt = _key_resp_pracStart_allKeys[_key_resp_pracStart_allKeys.length - 1].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    startComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function startRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'start' ---
    startComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_pracStart.corr, level);
    }
    psychoJS.experiment.addData('key_resp_pracStart.keys', key_resp_pracStart.keys);
    if (typeof key_resp_pracStart.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_pracStart.rt', key_resp_pracStart.rt);
        routineTimer.reset();
        }
    
    key_resp_pracStart.stop();
    // the Routine "start" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var blocks;
function blocksLoopBegin(blocksLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    blocks = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: sessionFileName,
      seed: undefined, name: 'blocks'
    });
    psychoJS.experiment.addLoop(blocks); // add the loop to the experiment
    currentLoop = blocks;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    blocks.forEach(function() {
      snapshot = blocks.getSnapshot();
    
      blocksLoopScheduler.add(importConditions(snapshot));
      blocksLoopScheduler.add(blockStartTextRoutineBegin(snapshot));
      blocksLoopScheduler.add(blockStartTextRoutineEachFrame());
      blocksLoopScheduler.add(blockStartTextRoutineEnd(snapshot));
      blocksLoopScheduler.add(trialRoutineBegin(snapshot));
      blocksLoopScheduler.add(trialRoutineEachFrame());
      blocksLoopScheduler.add(trialRoutineEnd(snapshot));
      blocksLoopScheduler.add(blockEndTextRoutineBegin(snapshot));
      blocksLoopScheduler.add(blockEndTextRoutineEachFrame());
      blocksLoopScheduler.add(blockEndTextRoutineEnd(snapshot));
      blocksLoopScheduler.add(blocksLoopEndIteration(blocksLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function blocksLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(blocks);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function blocksLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var sourceImageFile;
var blockStartTxt;
var sourceInfoTxt;
var _key_resp_blockStart_allKeys;
var blockStartTextComponents;
function blockStartTextRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'blockStartText' ---
    t = 0;
    blockStartTextClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_blockStart
    
    sourceImageFile = (srcImgRoot + sourceImage);
    
    blockStartTxt = (("You are about to begin block " + (blockN + 1)) + " out of 4.");
    
    switch (volatility) {
        case 0:
        stabInfo = 'Note: This source changes its general direction LESS OFTEN, and';
        break;
        case 1:
        stabInfo = 'Note: This source changes its general direction MORE OFTEN, and';
        break;
        }
    
    switch (stochasticity) {
        case 0:
        stochInfo = ' its laser beams are PRECISE.';
        break;
        case 1:
        stochInfo = ' its laser beams are DISPERSED.';
        break;
        }
    
    sourceInfoTxt = (stabInfo + stochInfo);
    radioactive_block_source.setImage(sourceImageFile);
    blockStart_text.setText(blockStartTxt);
    sourceInfo_text.setText(sourceInfoTxt);
    key_resp_blockStart.keys = undefined;
    key_resp_blockStart.rt = undefined;
    _key_resp_blockStart_allKeys = [];
    // keep track of which components have finished
    blockStartTextComponents = [];
    blockStartTextComponents.push(radioactive_block_source);
    blockStartTextComponents.push(text_2);
    blockStartTextComponents.push(blockStart_text);
    blockStartTextComponents.push(sourceInfo_text);
    blockStartTextComponents.push(key_resp_blockStart);
    
    blockStartTextComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function blockStartTextRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'blockStartText' ---
    // get current time
    t = blockStartTextClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *radioactive_block_source* updates
    if (t >= 0.0 && radioactive_block_source.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      radioactive_block_source.tStart = t;  // (not accounting for frame time here)
      radioactive_block_source.frameNStart = frameN;  // exact frame index
      
      radioactive_block_source.setAutoDraw(true);
    }

    
    // *text_2* updates
    if (t >= 0.0 && text_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_2.tStart = t;  // (not accounting for frame time here)
      text_2.frameNStart = frameN;  // exact frame index
      
      text_2.setAutoDraw(true);
    }

    
    // *blockStart_text* updates
    if (t >= 0.0 && blockStart_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      blockStart_text.tStart = t;  // (not accounting for frame time here)
      blockStart_text.frameNStart = frameN;  // exact frame index
      
      blockStart_text.setAutoDraw(true);
    }

    
    // *sourceInfo_text* updates
    if (((session == '1')) && sourceInfo_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      sourceInfo_text.tStart = t;  // (not accounting for frame time here)
      sourceInfo_text.frameNStart = frameN;  // exact frame index
      
      sourceInfo_text.setAutoDraw(true);
    }

    
    // *key_resp_blockStart* updates
    if (t >= 0.0 && key_resp_blockStart.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_blockStart.tStart = t;  // (not accounting for frame time here)
      key_resp_blockStart.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_blockStart.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_blockStart.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_blockStart.clearEvents(); });
    }

    if (key_resp_blockStart.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_blockStart.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_blockStart_allKeys = _key_resp_blockStart_allKeys.concat(theseKeys);
      if (_key_resp_blockStart_allKeys.length > 0) {
        key_resp_blockStart.keys = _key_resp_blockStart_allKeys[_key_resp_blockStart_allKeys.length - 1].name;  // just the last key pressed
        key_resp_blockStart.rt = _key_resp_blockStart_allKeys[_key_resp_blockStart_allKeys.length - 1].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    blockStartTextComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function blockStartTextRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'blockStartText' ---
    blockStartTextComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_blockStart.corr, level);
    }
    psychoJS.experiment.addData('key_resp_blockStart.keys', key_resp_blockStart.keys);
    if (typeof key_resp_blockStart.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_blockStart.rt', key_resp_blockStart.rt);
        routineTimer.reset();
        }
    
    key_resp_blockStart.stop();
    // the Routine "blockStartText" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var _pj;
var blockfilepath;
var storedStream;
var storedStream_np;
var nFrames;
var currentFrame;
var laserRotation;
var trueMean;
var trueVariance;
var laserRotation_rad;
var hit_i;
var first_hit;
var shieldRotation_all;
var fullTrueMean;
var initialDiff;
var triggerValue;
var sendTrigger;
var sendResponseTriggers;
var top_amount;
var bottom_amount;
var totalReward;
var top_amount_round;
var bottom_amount_round;
var top_amount_text;
var bottom_amount_text;
var true_angle;
var unique_list;
var counts;
var laser_on;
var laser_frame_ct;
var red_bar_opac;
var trialComponents;
function trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'trial' ---
    t = 0;
    trialClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_changeLoss
    var _pj;
    function _pj_snippets(container) {
        function in_es6(left, right) {
            if (((right instanceof Array) || ((typeof right) === "string"))) {
                return (right.indexOf(left) > (- 1));
            } else {
                if (((right instanceof Map) || (right instanceof Set) || (right instanceof WeakMap) || (right instanceof WeakSet))) {
                    return right.has(left);
                } else {
                    return (left in right);
                }
            }
        }
        container["in_es6"] = in_es6;
        return container;
    }
    _pj = {};
    _pj_snippets(_pj);
    
    shieldDegrees = 20;
    shieldRadians = ((shieldDegrees * pi_val) / 180);
    shieldWidth = ((Math.sin(shieldRadians)*CIRCLE_RADIUS)*1.5);
    shieldHeight = ((Math.cos(shieldRadians)*CIRCLE_RADIUS)*1.5);
    
    rad_range_X = [];
    for (var i, _pj_c = 0, _pj_a = util.range(1, ((20 * 2) + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
        i = _pj_a[_pj_c];
        rad_range_X.push(((- shieldRadians) + ((shieldRadians / 20) * (i - 1))));
    }
    rad_range_Y = [];
    for (var i, _pj_c = 0, _pj_a = util.range(1, ((20 * 2) + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
        i = _pj_a[_pj_c];
        rad_range_Y.push(((- shieldRadians) + ((shieldRadians / 20) * (i - 1))));
    }
    shieldX = function () {
        var _pj_a = [], _pj_b = rad_range_X;
        for (var _pj_c = 0, _pj_d = _pj_b.length; (_pj_c < _pj_d); _pj_c += 1) {
            var shieldRadians_i = _pj_b[_pj_c];
            _pj_a.push(((Math.sin(shieldRadians_i) * CIRCLE_RADIUS) * 1.1));
        }
        return _pj_a;
    }
    .call(this);
    shieldY = function () {
        var _pj_a = [], _pj_b = rad_range_Y;
        for (var _pj_c = 0, _pj_d = _pj_b.length; (_pj_c < _pj_d); _pj_c += 1) {
            var shieldRadians_i = _pj_b[_pj_c];
            _pj_a.push(((Math.cos(shieldRadians_i) * CIRCLE_RADIUS) * 1.1));
        }
        return _pj_a;
    }
    .call(this);
    
    shieldX.unshift(0);
    shieldY.unshift(0);
    
    shieldCoordsPrelim = [shieldX, shieldY];
    shieldCoords = shieldCoordsPrelim[0].map((_, colIndex) => shieldCoordsPrelim.map(row => row[colIndex]));
    
    blockfilepath = "stimgen/"+blockFileName;
    
    storedStream = new TrialHandler({
        psychoJS: psychoJS,
        nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
        extraInfo: expInfo, originPath: undefined,
        trialList: 'sequences/'+blockFileName,
        seed: undefined, name: 'storedStream_np'});
    
    storedStream_np = storedStream.trialList.map(({ true_pos, obs_pos, true_var }) => ({ true_pos: true_pos, obs_pos: obs_pos, true_var: true_var }));
    
    shieldRotation = 360;
    nFrames = (storedStream_np.length - 1);
    currentFrame = 0;
    laserRotation = Number.parseFloat(storedStream_np[0]['obs_pos']);
    trueMean = Number.parseFloat(storedStream_np[0]['true_pos']);
    trueVariance = Number.parseFloat(storedStream_np[0]['true_var']);
    laserRotation_rad = ((laserRotation * pi_val) / 180);
    
    hit_i = 0;
    first_hit = 0;
    
    // Create arrays to store movement data and trueMean in order to calculate the penalty later
    shieldRotation_all = [];
    fullTrueMean = [];
    // Calculate initial difference between shield position and laser true mean
    if ((shieldRotation-trueMean) > 180) {
            initialDiff = shieldRotation-trueMean;
            } else {
                initialDiff = trueMean;
        }
        console.log(initialDiff)
    
    
    triggerValue = 11;
    sendTrigger = true;
    sendResponseTriggers = true;
    
    if ((wins === 0)) {
        bar_length = 0.5;
        bar_position = -0.05;
        top_amount = 1;
        bottom_amount = 0.8;
        totalReward = 1;
        reward_change_colour = [1, (- 1), (- 1)];
    } else {
        top_amount = 4;
        bottom_amount = 3;
        totalReward = 3.5;
        reward_change_colour = [(- 1), (- 1), 1];
    }
    
    top_amount_round = top_amount.toFixed(2);
    bottom_amount_round = bottom_amount.toFixed(2);
    
    top_amount_text = `£${top_amount_round}`;
    bottom_amount_text = `£${bottom_amount_round}`;
    
    true_angle = function () {
        var _pj_a = [], _pj_b = storedStream_np;
        for (var _pj_c = 0, _pj_d = _pj_b.length; (_pj_c < _pj_d); _pj_c += 1) {
            var tple = _pj_b[_pj_c]['obs_pos'];
            _pj_a.push(tple);
        }
        return _pj_a;
    }
    .call(this);
    
    true_angle = function () {
        var _pj_a = [], _pj_b = true_angle;
        for (var _pj_c = 0, _pj_d = _pj_b.length; (_pj_c < _pj_d); _pj_c += 1) {
            var ta = _pj_b[_pj_c];
            _pj_a.push(Number.parseFloat(ta));
        }
        return _pj_a;
    }
    .call(this);
    unique_list = [];
    for (var x, _pj_c = 0, _pj_a = true_angle, _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
        x = _pj_a[_pj_c];
        if ((! _pj.in_es6(x, unique_list))) {
            unique_list.push(x);
        }
    }
    unique_list.sort();
    counts = function () {
        var _pj_a = [], _pj_b = unique_list;
        for (var _pj_c = 0, _pj_d = _pj_b.length; (_pj_c < _pj_d); _pj_c += 1) {
            var ua = _pj_b[_pj_c];
            _pj_a.push(util.count(true_angle, ua));
        }
        return _pj_a;
    }
    .call(this);
    
    laser_on = Math.min(...counts);
    laser_frame_ct = 0;
    
    laser.setAutoDraw(false);
    laser_long.setAutoDraw(false);
    
    progress_bar_length = 0;
    progress_bar_position = -0.4;
    
    red_bar_opac = 0; // set red bar to transparent to start with
    
    kb.clock.reset();
    kb.start();
    kb.clearEvents();
    laser.setPos([0, (- 0.025)]);
    laser.setSize([0.048, 0.048]);
    laser_long.setPos([0, (- 0.025)]);
    laser_long.setSize([0.048, 0.048]);
    radioactive.setImage(sourceImageFile);
    // keep track of which components have finished
    trialComponents = [];
    trialComponents.push(earth_background);
    trialComponents.push(harmless_area);
    trialComponents.push(shield);
    trialComponents.push(shield_centre);
    trialComponents.push(shield_bg_short);
    trialComponents.push(laser);
    trialComponents.push(laser_long);
    trialComponents.push(radioactive);
    trialComponents.push(reward_bar_red);
    trialComponents.push(reward_bar);
    trialComponents.push(progress_bar_edge);
    trialComponents.push(progress_bar);
    trialComponents.push(reward_text_top);
    trialComponents.push(reward_text_bottom);
    trialComponents.push(start_text);
    trialComponents.push(end_text);
    
    trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var keyReleaseThisFrame;
var newTriggerValue;
var currentHit;
var laser_long_opacity;
var shieldColour;
function trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'trial' ---
    // get current time
    t = trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from code_changeLoss
    laser.setAutoDraw(false)
    laser_long.setAutoDraw(false)
    radioactive.setAutoDraw(false)
    
    laser.setAutoDraw(true)
    laser_long.setAutoDraw(true)
    radioactive.setAutoDraw(true)
    
    if (hit_i) {
        hit_i = 0;
    } else {
        if (first_hit) {
            laser_long.setAutoDraw(true);
        }
    }
    
    if ((bar_length <= 0)) {
        bar_length = 0.5;
        bar_position = -0.05;
        top_amount = (top_amount - 0.2);
        bottom_amount = (bottom_amount - 0.2);
        
        top_amount_round = top_amount.toFixed(2);
        bottom_amount_round = bottom_amount.toFixed(2);
    
        top_amount_text = `£${top_amount_round}`;
        bottom_amount_text = `£${bottom_amount_round}`;
    }
    
    if ((totalReward <= 0)) {
        bar_length = 0.25;
        bar_position = -0.175;
        top_amount = 0.2;
        bottom_amount = 0.0;
        
        top_amount_round = top_amount.toFixed(2);
        bottom_amount_round = bottom_amount.toFixed(2);
    
        top_amount_text = `£${top_amount_round}`;
        bottom_amount_text = `£${bottom_amount_round}`;
    
        totalReward = 0.1;
    }
    
    sendTrigger = false;
    keyReleaseThisFrame = false;
    triggerValue = 0;
    
    let keys_LR_released = kb.getKeys({keyList: keys_move, waitRelease: true, clear: true});
    
    if (keys_LR_released.length > 0)
    {
        let keys_LR = kb.getKeys({keyList: keys_move, waitRelease: false, clear: true});
        
        triggerValue = 7;
        sendTrigger = true;
        keyReleaseThisFrame = true;
        
        if (keys_LR.length > 0)
        {
            key_name = keys_LR[keys_LR.length - 1].name;
            key_duration = keys_LR[keys_LR.length - 1].duration;
            if(key_name === key_right && key_duration == undefined)
            {
                 shieldRotation += ROTATION_SPEED;
                 newTriggerValue = 3;
            }
            else if(key_name === key_left && key_duration == undefined)
            {
                 shieldRotation -= ROTATION_SPEED;
                 newTriggerValue = 4;
            }
            if (sendResponseTriggers)
            {
                triggerValue = newTriggerValue;
                sendTrigger = true;
                sendResponseTriggers = false;
            }
        }
    }
    else
    {
        let keys_LR = kb.getKeys({keyList: keys_move, waitRelease: false, clear: false});
        if (keys_LR.length > 0)
        {
            key_name = keys_LR[keys_LR.length - 1].name;
            key_duration = keys_LR[keys_LR.length - 1].duration;
            if(key_name === key_right && key_duration == undefined)
            {
                 shieldRotation += ROTATION_SPEED;
                 newTriggerValue = 3;
            }
            else if(key_name === key_left && key_duration == undefined)
            {
                 shieldRotation -= ROTATION_SPEED;
                 newTriggerValue = 4;
            }
            if (sendResponseTriggers)
            {
                triggerValue = newTriggerValue;
                sendTrigger = true;
                sendResponseTriggers = false;
            }
        }
    }
    
    if ((shieldDegrees < minShieldDegrees)) {
        shieldDegrees = minShieldDegrees;
    }
    if ((shieldDegrees > maxShieldDegrees)) {
        shieldDegrees = maxShieldDegrees;
    }
    
    shieldRadians = ((shieldDegrees * pi_val) / 180);
    shieldWidth = ((Math.sin(shieldRadians) * CIRCLE_RADIUS) * 1.5);
    shieldHeight = ((Math.cos(shieldRadians) * CIRCLE_RADIUS) * 1.5);
    
    rad_range_X = [];
    for (var i, _pj_c = 0, _pj_a = util.range(1, ((20 * 2) + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
        i = _pj_a[_pj_c];
        rad_range_X.push(((- shieldRadians) + ((shieldRadians / 20) * (i - 1))));
    }
    rad_range_Y = [];
    for (var i, _pj_c = 0, _pj_a = util.range(1, ((20 * 2) + 1)), _pj_b = _pj_a.length; (_pj_c < _pj_b); _pj_c += 1) {
        i = _pj_a[_pj_c];
        rad_range_Y.push(((- shieldRadians) + ((shieldRadians / 20) * (i - 1))));
    }
    
    shieldX = function () {
        var _pj_a = [], _pj_b = rad_range_X;
        for (var _pj_c = 0, _pj_d = _pj_b.length; (_pj_c < _pj_d); _pj_c += 1) {
            var shieldRadians_i = _pj_b[_pj_c];
            _pj_a.push(((Math.sin(shieldRadians_i) * CIRCLE_RADIUS) * 1.1));
        }
        return _pj_a;
    }
    .call(this);
    shieldY = function () {
        var _pj_a = [], _pj_b = rad_range_Y;
        for (var _pj_c = 0, _pj_d = _pj_b.length; (_pj_c < _pj_d); _pj_c += 1) {
            var shieldRadians_i = _pj_b[_pj_c];
            _pj_a.push(((Math.cos(shieldRadians_i) * CIRCLE_RADIUS) * 1.1));
        }
        return _pj_a;
    }
    .call(this);
    
    shieldX.unshift(0);
    shieldY.unshift(0);
    
    shieldCoordsPrelim = [shieldX, shieldY];
    shieldCoords = shieldCoordsPrelim[0].map((_, colIndex) => shieldCoordsPrelim.map(row => row[colIndex]));
    
    if ((currentFrame < nFrames)) {
        laserRotation = Number.parseFloat(storedStream_np[currentFrame]['obs_pos']);
        trueMean = Number.parseFloat(storedStream_np[currentFrame]['true_pos']);
        trueVariance = Number.parseFloat(storedStream_np[currentFrame]['true_var']);
        if ((currentFrame > 0)) {
            if ((Number.parseFloat(storedStream_np[currentFrame]['obs_pos']) !== Number.parseFloat(storedStream_np[(currentFrame - 1)]['obs_pos']))) {
                laser_frame_ct = 0;
            } else {
                laser_frame_ct = (laser_frame_ct + 1);
            }
            if ((laser_frame_ct <= laser_on)) {
                laser.setAutoDraw(true);
                laser_long.setAutoDraw(true);
            } 
            else {
                laser.setAutoDraw(false);
                laser_long.setAutoDraw(false);
            }
        }
    }
    
    currentHit = ((((shieldRotation - laserRotation + shieldDegrees) % 360))+ 360) % 360 <= (2* shieldDegrees);
    
    if ((currentFrame === 0)) {
        if ((! sendTrigger)) {
            if (currentHit) {
                triggerValue = 1;
            } else {
                triggerValue = 2;
            }
            sendTrigger = true;
        }
        if (currentHit) {
            bar_length = bar_length;
            bar_position = bar_position;
            totalReward = totalReward;
            red_bar_length = 0;
            red_bar_opac = 0; // if beam hit shield, hide red bar
        } else {
            if ((totalReward > 0)) {
                bar_length = (bar_length - (2.5 * lossFactor));
                bar_position = bar_position - 0.5*(2.5 * lossFactor);
                totalReward = (totalReward - lossFactor);
                red_bar_length = (2.5 * lossFactor);
                red_bar_opac = 1; // red bar shows
            } else {
                bar_length = 1e-05;
                bar_position = -0.3 + (1e-05/2);
                totalReward = 0;
                red_bar_length = 0;
                red_bar_opac = 1; // red bar shows
            }
        }
    }
    if ((currentFrame > 0)) {
        if ((Number.parseFloat(storedStream_np[currentFrame]['obs_pos']) !== Number.parseFloat(storedStream_np[(currentFrame - 1)]['obs_pos']))) {
            if ((! sendTrigger)) {
                if (currentHit) {
                    triggerValue = 1;
                } else {
                    triggerValue = 2;
                }
                sendTrigger = true;
            }
            if (currentHit) {
                bar_length = bar_length;
                bar_position = bar_position;
                totalReward = totalReward;
                red_bar_length = 0;
                red_bar_opac = 0; // if beam hit shield, hide red bar
            } else {
                if ((totalReward > 0)) {
                    bar_length = (bar_length - (2.5 * lossFactor));
                    bar_position = bar_position - 0.5*(2.5 * lossFactor);
                    totalReward = (totalReward - lossFactor);
                    red_bar_length = (2.5 * lossFactor);
                    red_bar_opac = 1; // if beam didn't hit shield, show red bar
                } else {
                    bar_length = 1e-05;
                    bar_position = -0.3 + (1e-05/2);
                    totalReward = 0;
                    red_bar_length = 0;
                    red_bar_opac = 1; // if beam didn't hit shield, show red bar
                }
            }
        }
    }
    if (currentHit) {
        laser_long_opacity = 0;
        shieldColour = [1,1,1] // make shield white no matter what
       
        hit_i = 1;
        first_hit = 1;
    } else {
        laser_long_opacity = 1;
        shieldColour = [1,1,1]
    }
    
    if (keyReleaseThisFrame) {
        sendResponseTriggers = true;
    }
    
    if ((currentFrame < nFrames)) {
        currentFrame = (currentFrame + 1);
        
        console.log('currentFrame = '+ currentFrame);
        console.log('laserRotation = '+ laserRotation);
    
    
        psychoJS.experiment.addData('blockN', blockN)
    
        psychoJS.experiment.addData('blockID', blockID)
        psychoJS.experiment.addData('sourceImage', sourceImage) 
    
    
        psychoJS.experiment.addData('currentFrame', currentFrame)
        psychoJS.experiment.addData('laserRotation', laserRotation)
        psychoJS.experiment.addData('shieldRotation', shieldRotation)
        psychoJS.experiment.addData('shieldDegrees', shieldDegrees) 
        psychoJS.experiment.addData('currentHit', currentHit)
        psychoJS.experiment.addData('totalReward', totalReward) 
        psychoJS.experiment.addData('sendTrigger', sendTrigger) 
        psychoJS.experiment.addData('triggerValue', triggerValue)
        psychoJS.experiment.addData('trueMean', trueMean)
        psychoJS.experiment.addData('trueVariance', trueVariance)
        psychoJS.experiment.addData('volatility', volatility)
        psychoJS.experiment.addData('reward', totalReward)
    
        psychoJS.experiment.nextEntry() // save data as new row
    
        //store shield rotation and true mean
        shieldRotation_all.push(shieldRotation);
        fullTrueMean.push(trueMean);
        
    } else {
        
        psychoJS.experiment.addData('blockN', blockN)
    
        psychoJS.experiment.addData('blockID', blockID)
        psychoJS.experiment.addData('sourceImage', sourceImage) 
    
    
        psychoJS.experiment.addData('currentFrame', currentFrame)
        psychoJS.experiment.addData('laserRotation', laserRotation)
        psychoJS.experiment.addData('shieldRotation', shieldRotation)
        psychoJS.experiment.addData('shieldDegrees', shieldDegrees) 
        psychoJS.experiment.addData('currentHit', currentHit)
        psychoJS.experiment.addData('totalReward', totalReward) 
        psychoJS.experiment.addData('sendTrigger', sendTrigger) 
        psychoJS.experiment.addData('triggerValue', triggerValue)
        psychoJS.experiment.addData('trueMean', trueMean)
        psychoJS.experiment.addData('trueVariance', trueVariance)
        psychoJS.experiment.addData('volatility', volatility)
        psychoJS.experiment.addData('reward', totalReward)
    
        psychoJS.experiment.nextEntry() // save data as new row
        
        //store shield rotation and true mean
        shieldRotation_all.push(shieldRotation);
        fullTrueMean.push(trueMean);
    
        triggerValue = 99;
        sendTrigger = true;
    }
    progress_bar_length = (progress_bar_length + (0.8 / nFrames));
    progress_bar_position = progress_bar_position + (0.4 / nFrames);
    
    if (currentFrame === nFrames) {
        laser.setAutoDraw(false)
        laser_long.setAutoDraw(false)
        radioactive.setAutoDraw(false)
    }
    
    
    
    // *earth_background* updates
    if (frameN >= 0 && earth_background.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      earth_background.tStart = t;  // (not accounting for frame time here)
      earth_background.frameNStart = frameN;  // exact frame index
      
      earth_background.setAutoDraw(true);
    }

    if (earth_background.status === PsychoJS.Status.STARTED && frameN >= (earth_background.frameNStart + nFrames)) {
      earth_background.setAutoDraw(false);
    }
    
    // *harmless_area* updates
    if (frameN >= 0 && harmless_area.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      harmless_area.tStart = t;  // (not accounting for frame time here)
      harmless_area.frameNStart = frameN;  // exact frame index
      
      harmless_area.setAutoDraw(true);
    }

    if (harmless_area.status === PsychoJS.Status.STARTED && frameN >= (harmless_area.frameNStart + nFrames)) {
      harmless_area.setAutoDraw(false);
    }
    
    // *shield* updates
    if (frameN >= 0 && shield.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shield.tStart = t;  // (not accounting for frame time here)
      shield.frameNStart = frameN;  // exact frame index
      
      shield.setAutoDraw(true);
    }

    if (shield.status === PsychoJS.Status.STARTED && frameN >= (shield.frameNStart + nFrames)) {
      shield.setAutoDraw(false);
    }
    
    if (shield.status === PsychoJS.Status.STARTED){ // only update if being drawn
      shield.setFillColor(new util.Color(shieldColour), false);
      shield.setOri(shieldRotation, false);
      shield.setVertices(shieldCoords, false);
      shield.setLineColor(new util.Color([0, 0, 0]), false);
    }
    
    // *shield_centre* updates
    if (frameN >= 0 && shield_centre.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shield_centre.tStart = t;  // (not accounting for frame time here)
      shield_centre.frameNStart = frameN;  // exact frame index
      
      shield_centre.setAutoDraw(true);
    }

    if (shield_centre.status === PsychoJS.Status.STARTED && frameN >= (shield_centre.frameNStart + nFrames)) {
      shield_centre.setAutoDraw(false);
    }
    
    if (shield_centre.status === PsychoJS.Status.STARTED){ // only update if being drawn
      shield_centre.setOri(shieldRotation, false);
      shield_centre.setVertices([[0, 0], [0, (CIRCLE_RADIUS * 1.2)]], false);
    }
    
    // *shield_bg_short* updates
    if (frameN >= 0 && shield_bg_short.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      shield_bg_short.tStart = t;  // (not accounting for frame time here)
      shield_bg_short.frameNStart = frameN;  // exact frame index
      
      shield_bg_short.setAutoDraw(true);
    }

    if (shield_bg_short.status === PsychoJS.Status.STARTED && frameN >= (shield_bg_short.frameNStart + nFrames)) {
      shield_bg_short.setAutoDraw(false);
    }
    
    if (shield_bg_short.status === PsychoJS.Status.STARTED){ // only update if being drawn
      shield_bg_short.setFillColor(new util.Color([0, 0, 0]), false);
      shield_bg_short.setOri(shieldRotation, false);
      shield_bg_short.setVertices(shieldCoords, false);
      shield_bg_short.setLineColor(new util.Color([0, 0, 0]), false);
    }
    
    // *laser* updates
    if (frameN >= 0 && laser.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      laser.tStart = t;  // (not accounting for frame time here)
      laser.frameNStart = frameN;  // exact frame index
      
      laser.setAutoDraw(true);
    }

    if (laser.status === PsychoJS.Status.STARTED && frameN >= (laser.frameNStart + nFrames)) {
      laser.setAutoDraw(false);
    }
    
    if (laser.status === PsychoJS.Status.STARTED){ // only update if being drawn
      laser.setOri(laserRotation, false);
      laser.setVertices([[0, 0], [0, (CIRCLE_RADIUS * 1.1)]], false);
    }
    
    // *laser_long* updates
    if (t >= 0.0 && laser_long.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      laser_long.tStart = t;  // (not accounting for frame time here)
      laser_long.frameNStart = frameN;  // exact frame index
      
      laser_long.setAutoDraw(true);
    }

    if (laser_long.status === PsychoJS.Status.STARTED && frameN >= (laser_long.frameNStart + nFrames)) {
      laser_long.setAutoDraw(false);
    }
    
    if (laser_long.status === PsychoJS.Status.STARTED){ // only update if being drawn
      laser_long.setOpacity(laser_long_opacity, false);
      laser_long.setOri(laserRotation, false);
      laser_long.setVertices([[0, 0], [0, (CIRCLE_RADIUS * 1.4)]], false);
    }
    
    // *radioactive* updates
    if (frameN >= 0 && radioactive.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      radioactive.tStart = t;  // (not accounting for frame time here)
      radioactive.frameNStart = frameN;  // exact frame index
      
      radioactive.setAutoDraw(true);
    }

    if (radioactive.status === PsychoJS.Status.STARTED && frameN >= (radioactive.frameNStart + nFrames)) {
      radioactive.setAutoDraw(false);
    }
    
    // *reward_bar_red* updates
    if (frameN >= 0 && reward_bar_red.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      reward_bar_red.tStart = t;  // (not accounting for frame time here)
      reward_bar_red.frameNStart = frameN;  // exact frame index
      
      reward_bar_red.setAutoDraw(true);
    }

    if (reward_bar_red.status === PsychoJS.Status.STARTED && frameN >= (reward_bar_red.frameNStart + nFrames)) {
      reward_bar_red.setAutoDraw(false);
    }
    
    if (reward_bar_red.status === PsychoJS.Status.STARTED){ // only update if being drawn
      reward_bar_red.setFillColor(new util.Color(reward_change_colour), false);
      reward_bar_red.setOpacity(red_bar_opac, false);
      reward_bar_red.setPos([0.6, ((- 0.3) + bar_length)], false);
      reward_bar_red.setSize([0.05, red_bar_length], false);
      reward_bar_red.setLineColor(new util.Color(reward_change_colour), false);
    }
    
    // *reward_bar* updates
    if (frameN >= 0 && reward_bar.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      reward_bar.tStart = t;  // (not accounting for frame time here)
      reward_bar.frameNStart = frameN;  // exact frame index
      
      reward_bar.setAutoDraw(true);
    }

    if (reward_bar.status === PsychoJS.Status.STARTED && frameN >= (reward_bar.frameNStart + nFrames)) {
      reward_bar.setAutoDraw(false);
    }
    
    if (reward_bar.status === PsychoJS.Status.STARTED){ // only update if being drawn
      reward_bar.setPos([0.6, bar_position], false);
      reward_bar.setSize([0.05, bar_length], false);
    }
    
    // *progress_bar_edge* updates
    if (frameN >= 0 && progress_bar_edge.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      progress_bar_edge.tStart = t;  // (not accounting for frame time here)
      progress_bar_edge.frameNStart = frameN;  // exact frame index
      
      progress_bar_edge.setAutoDraw(true);
    }

    if (progress_bar_edge.status === PsychoJS.Status.STARTED && frameN >= (progress_bar_edge.frameNStart + nFrames)) {
      progress_bar_edge.setAutoDraw(false);
    }
    
    if (progress_bar_edge.status === PsychoJS.Status.STARTED){ // only update if being drawn
      progress_bar_edge.setSize([0.8, 0.05], false);
    }
    
    // *progress_bar* updates
    if (frameN >= 0 && progress_bar.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      progress_bar.tStart = t;  // (not accounting for frame time here)
      progress_bar.frameNStart = frameN;  // exact frame index
      
      progress_bar.setAutoDraw(true);
    }

    if (progress_bar.status === PsychoJS.Status.STARTED && frameN >= (progress_bar.frameNStart + nFrames)) {
      progress_bar.setAutoDraw(false);
    }
    
    if (progress_bar.status === PsychoJS.Status.STARTED){ // only update if being drawn
      progress_bar.setPos([progress_bar_position, (- 0.45)], false);
      progress_bar.setSize([progress_bar_length, 0.05], false);
    }
    
    // *reward_text_top* updates
    if (frameN >= 0 && reward_text_top.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      reward_text_top.tStart = t;  // (not accounting for frame time here)
      reward_text_top.frameNStart = frameN;  // exact frame index
      
      reward_text_top.setAutoDraw(true);
    }

    if (reward_text_top.status === PsychoJS.Status.STARTED && frameN >= (reward_text_top.frameNStart + nFrames)) {
      reward_text_top.setAutoDraw(false);
    }
    
    if (reward_text_top.status === PsychoJS.Status.STARTED){ // only update if being drawn
      reward_text_top.setText(top_amount_text, false);
    }
    
    // *reward_text_bottom* updates
    if (frameN >= 0 && reward_text_bottom.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      reward_text_bottom.tStart = t;  // (not accounting for frame time here)
      reward_text_bottom.frameNStart = frameN;  // exact frame index
      
      reward_text_bottom.setAutoDraw(true);
    }

    if (reward_text_bottom.status === PsychoJS.Status.STARTED && frameN >= (reward_text_bottom.frameNStart + nFrames)) {
      reward_text_bottom.setAutoDraw(false);
    }
    
    if (reward_text_bottom.status === PsychoJS.Status.STARTED){ // only update if being drawn
      reward_text_bottom.setText(bottom_amount_text, false);
    }
    
    // *start_text* updates
    if (frameN >= 0 && start_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      start_text.tStart = t;  // (not accounting for frame time here)
      start_text.frameNStart = frameN;  // exact frame index
      
      start_text.setAutoDraw(true);
    }

    if (start_text.status === PsychoJS.Status.STARTED && frameN >= (start_text.frameNStart + nFrames)) {
      start_text.setAutoDraw(false);
    }
    
    // *end_text* updates
    if (frameN >= 0 && end_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      end_text.tStart = t;  // (not accounting for frame time here)
      end_text.frameNStart = frameN;  // exact frame index
      
      end_text.setAutoDraw(true);
    }

    if (end_text.status === PsychoJS.Status.STARTED && frameN >= (end_text.frameNStart + nFrames)) {
      end_text.setAutoDraw(false);
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var totalReward_round;
var trueMeanChange;
var moveChange;
var movePercent;
var moveCostFactor;
var fullMovement;
var laserMovePercent;
var moveTooMuch;
var penalty;
function trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'trial' ---
    trialComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    // Run 'End Routine' code from code_changeLoss
    
    // only count reward earned in the total rewards
    // if we are completing main phase, not training phase
    
    totalReward_tot = (totalReward_tot + totalReward);
    
    totalReward_round = totalReward.toFixed(2)
    totalReward_text = `£${totalReward_round}`;
    
    triggerValue = 0;
    sendTrigger = false;
    
    console.log(totalReward_tot) 
    
    
    // Movement punishment
    trueMeanChange = [];
    moveChange = [];
    movePercent = [];
    
    //Set cost factor
    moveCostFactor = 1.0;
    
    // Calculate trueMean change on each frame.
    // Jump sizes can only be 20, 30 or 40 degrees (pos & neg). 
    // So we can take the abs(diff(trueMean)), but then replace any values that are 
    // larger than 300 with the difference between 360 and the value
    
    for (let i = 1; i < fullTrueMean.length; i++) {
      let jump = Math.abs(fullTrueMean[i] - fullTrueMean[i - 1]);
    
      if (jump > MAX_JUMP_SIZE) {
        jump = 360 - jump;
      }
    
      trueMeanChange.push(jump);
    }
    
    fullMovement = shieldRotation_all;
    moveChange = diff(fullMovement);
    movePercent = moveChange.reduce((sum, val) => sum + Math.abs(val), 0) / nFrames;
    
    laserMovePercent = trueMeanChange.reduce((sum, val) => sum + Math.abs(val), 0);
    // Add back the difference between the initial shield position and first trueMean
    laserMovePercent = (laserMovePercent + initialDiff) / nFrames;
    moveTooMuch = movePercent - laserMovePercent;
    penalty = moveCostFactor * moveTooMuch;
    
    
    // the Routine "trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var penalty_round;
var punishment_text;
var _key_resp_blockEnd_allKeys;
var blockEndTextComponents;
function blockEndTextRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'blockEndText' ---
    t = 0;
    blockEndTextClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_blockEnd
    totalReward_round = totalReward.toFixed(2)
    
    blockN += 1;
    
    totalReward_text = "In this block, you earned: £" + totalReward_round
    blockEnd_text = "Well done, you just finished block "+ blockN+ " of 4. \n If you wish, you can now take a short break."
    
    penalty_round = penalty.toFixed(2)
    
    console.log(penalty_round)
    
    if (penalty < 0.05) {
        punishment_text = "You did not move excessively, so we won't have to subtract any money from your reward."
        penalty_round = 0;
        
        } else {
            punishment_text = 'You used some energy to move the shield, so we will subtract this amount from your reward: £ '+ penalty_round + '.';
    }
    totalPenalty = totalPenalty + penalty_round;
    
    psychoJS.experiment.addData('penalty', penalty_round)
    
    textPause.setText(blockEnd_text);
    reward_text.setText(totalReward_text);
    key_resp_blockEnd.keys = undefined;
    key_resp_blockEnd.rt = undefined;
    _key_resp_blockEnd_allKeys = [];
    text_punish.setText(punishment_text);
    // keep track of which components have finished
    blockEndTextComponents = [];
    blockEndTextComponents.push(textPause);
    blockEndTextComponents.push(reward_text);
    blockEndTextComponents.push(textContinue);
    blockEndTextComponents.push(key_resp_blockEnd);
    blockEndTextComponents.push(text_punish);
    
    blockEndTextComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function blockEndTextRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'blockEndText' ---
    // get current time
    t = blockEndTextClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *textPause* updates
    if (t >= 0.0 && textPause.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textPause.tStart = t;  // (not accounting for frame time here)
      textPause.frameNStart = frameN;  // exact frame index
      
      textPause.setAutoDraw(true);
    }

    
    // *reward_text* updates
    if (t >= 0.0 && reward_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      reward_text.tStart = t;  // (not accounting for frame time here)
      reward_text.frameNStart = frameN;  // exact frame index
      
      reward_text.setAutoDraw(true);
    }

    
    // *textContinue* updates
    if (t >= 1.0 && textContinue.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textContinue.tStart = t;  // (not accounting for frame time here)
      textContinue.frameNStart = frameN;  // exact frame index
      
      textContinue.setAutoDraw(true);
    }

    
    // *key_resp_blockEnd* updates
    if (t >= 1.0 && key_resp_blockEnd.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_blockEnd.tStart = t;  // (not accounting for frame time here)
      key_resp_blockEnd.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_blockEnd.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_blockEnd.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_blockEnd.clearEvents(); });
    }

    if (key_resp_blockEnd.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_blockEnd.getKeys({keyList: ['space'], waitRelease: false});
      _key_resp_blockEnd_allKeys = _key_resp_blockEnd_allKeys.concat(theseKeys);
      if (_key_resp_blockEnd_allKeys.length > 0) {
        key_resp_blockEnd.keys = _key_resp_blockEnd_allKeys[_key_resp_blockEnd_allKeys.length - 1].name;  // just the last key pressed
        key_resp_blockEnd.rt = _key_resp_blockEnd_allKeys[_key_resp_blockEnd_allKeys.length - 1].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *text_punish* updates
    if (t >= 0.0 && text_punish.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_punish.tStart = t;  // (not accounting for frame time here)
      text_punish.frameNStart = frameN;  // exact frame index
      
      text_punish.setAutoDraw(true);
    }

    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    blockEndTextComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function blockEndTextRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'blockEndText' ---
    blockEndTextComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_blockEnd.corr, level);
    }
    psychoJS.experiment.addData('key_resp_blockEnd.keys', key_resp_blockEnd.keys);
    if (typeof key_resp_blockEnd.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_blockEnd.rt', key_resp_blockEnd.rt);
        routineTimer.reset();
        }
    
    key_resp_blockEnd.stop();
    // the Routine "blockEndText" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var totalReward_tot_round;
var totRew_text;
var totPenalty_text;
var payment;
var _expEnd_space_allKeys;
var expEndTextComponents;
function expEndTextRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'expEndText' ---
    t = 0;
    expEndTextClock.reset(); // clock
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_totRew
    totalReward_tot_round = totalReward_tot.toFixed(2);
    
    totRew_text = "Your bonus for this session is: £" + totalReward_tot_round;
    totPenalty_text = "Your penalty for this round is: £" + totalPenalty;
    // save the final total reward
    
    psychoJS.experiment.addData('bonus', totalReward_tot_round) 
    
    psychoJS.experiment.addData('totalPenalty', totalPenalty)
    
    payment = totalReward_tot_round-totalPenalty;
    
    psychoJS.experiment.addData('payment', payment)
    finalReward_text.setText(totRew_text);
    expEnd_space.keys = undefined;
    expEnd_space.rt = undefined;
    _expEnd_space_allKeys = [];
    text_penaltyfinal.setText(totPenalty_text);
    // keep track of which components have finished
    expEndTextComponents = [];
    expEndTextComponents.push(textEndExp);
    expEndTextComponents.push(finalReward_text);
    expEndTextComponents.push(expEnd_space);
    expEndTextComponents.push(text_penaltyfinal);
    
    expEndTextComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function expEndTextRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'expEndText' ---
    // get current time
    t = expEndTextClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *textEndExp* updates
    if (t >= 0.0 && textEndExp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      textEndExp.tStart = t;  // (not accounting for frame time here)
      textEndExp.frameNStart = frameN;  // exact frame index
      
      textEndExp.setAutoDraw(true);
    }

    
    // *finalReward_text* updates
    if (t >= 0.0 && finalReward_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      finalReward_text.tStart = t;  // (not accounting for frame time here)
      finalReward_text.frameNStart = frameN;  // exact frame index
      
      finalReward_text.setAutoDraw(true);
    }

    
    // *expEnd_space* updates
    if (t >= 0.0 && expEnd_space.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      expEnd_space.tStart = t;  // (not accounting for frame time here)
      expEnd_space.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { expEnd_space.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { expEnd_space.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { expEnd_space.clearEvents(); });
    }

    if (expEnd_space.status === PsychoJS.Status.STARTED) {
      let theseKeys = expEnd_space.getKeys({keyList: ['space'], waitRelease: false});
      _expEnd_space_allKeys = _expEnd_space_allKeys.concat(theseKeys);
      if (_expEnd_space_allKeys.length > 0) {
        expEnd_space.keys = _expEnd_space_allKeys[_expEnd_space_allKeys.length - 1].name;  // just the last key pressed
        expEnd_space.rt = _expEnd_space_allKeys[_expEnd_space_allKeys.length - 1].rt;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *text_penaltyfinal* updates
    if (t >= 0.0 && text_penaltyfinal.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_penaltyfinal.tStart = t;  // (not accounting for frame time here)
      text_penaltyfinal.frameNStart = frameN;  // exact frame index
      
      text_penaltyfinal.setAutoDraw(true);
    }

    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    expEndTextComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function expEndTextRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'expEndText' ---
    expEndTextComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    expEnd_space.stop();
    // the Routine "expEndText" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
