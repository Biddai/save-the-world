### Notes re: peduks_laser_online_training
##### AXL 14/4/23

This repo contains the task used for the online training days (apart from the first) for laser task in PEDUKS.

- No instructions; only short reminder about goal, key mappings, and monetary bonus.
- Penalty is applied for moving shield excessively.
- The script takes 4 input variables: 
    - Participant ID (001 etc)
    - Visit no. (1 or 2, this refers to the week, so either before the 1st infusion visit or before the 2nd),
    - Session no. (01, 02, 03 - this refers to the training day), and 
    - Order (1 or 2, this refers to the counterbalancing)
- These 4 input variables can be manually inputted by participant, or read in via parameters in the link URL. 
    - To define variables via URL parameters, send link to participant with format: `https://run.pavlovia.org/axli/peduks_laser_online_training/?participant=[XXX]&session=[X]&visit=[X]&order=[X]`, replacing the `[X]` with numbers.
    - E.g., for participant 003, training day 1, visit 1 (before 1st infusion), and order condition 2, the link would be `https://run.pavlovia.org/axli/peduks_laser_online_training/?participant=003&session=1&visit=1&order=2`
- Based on these variables, the script loads the relevant session.csv file for the `conditions` parameter in the `blocks` loop. The relevant component would be welcome routine > setParameters code component > `"sessionFileName = sessionFileName = "sequences/peduks_onlineTrain_v4_order" + order + "/session_s" + session + "_onlineTrain_v4.csv"`. The contents of each session.csv file loads block order as follows:

| order	| starts with |	Day 1       | Day 2       | Day 3       |
| ----- | ----------- | ----------- | ----------- | ----------- |
| 1	    | stable	  | sp,sn,vp,vn	| vp,vn,sn,sp |	sn,vn,sp,vp |
| 2	    | volatile	  | vp,vn,sn,sp	| sp,sn,vp,vn |	sn,vn,sp,vp |

- Format of session.csv filenames are: `peduks_onlineTrain_v4_order[order]/session_training_s[session]_onelineTrain_v4.csv`
- These variables also determine the file name of the output csv, which adheres to BIDS standards: `sub-001_vis-1_ses-01_task-laser_type-onlineTrain.csv` 
- Source colours are colour-blind friendly, selected from the `Safe` palette from `rcartocolor` package: https://github.com/Nowosad/rcartocolor