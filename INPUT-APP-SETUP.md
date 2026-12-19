# Input form: set up (about 10 minutes, same as MKP Meet)

1. Sign in as greatercarolinas@mkpusa.org. script.google.com > New project. Name it "GBTQ NWTA Input".
2. Paste all of `Code.gs` into Code.gs.
3. Project Settings (gear) > Time zone: (GMT-05:00) Eastern Time - New York.
4. Function menu > `setup` > Run. Approve the permissions. The log shows the link to the new "GBTQ NWTA input data" Sheet.
5. Open that Sheet > Share. Add only the 2 or 3 people who will read the answers. Never "anyone with the link."
6. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Deploy, then copy the address ending in `/exec`.
7. Paste that address into `config.js` as `inputApiUrl`, upload to GitHub, and open the input page.
8. Test it with a fake answer, check the Sheet, then delete the test row.

## Later
- **Change the deadline:** edit `CLOSES_ON` in Code.gs (format 2027-01-08), then Deploy > Manage deployments > pencil > New version > Deploy. The page reads it from the script. Set it to '' for no end date.
- **Change a choice** (roles, how people feel, who's answering): edit the lists at the top of Code.gs, same redeploy. The page picks them up. Existing answers stay as they were.
- **Quick read of the room:** run `summary` from the function menu. The log shows counts.
- **Topic wording** on the page lives in `config.js` (`inputTopics`).
- **Optional:** set `CONTACT_EMAIL` (shown in the confirmation email) and `NOTIFY` (a one-line ping per answer).
- The Sheet saves the date of each answer, not the time. Name and email are saved only if typed.
- The public "I'm interested" sign-up can use this same script later; ask and I'll add it.
