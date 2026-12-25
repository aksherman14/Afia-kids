;{// Test hook only (added by the qa/ suites to the page they serve, never to the app): acknowledges the recommended screen time notice
// on sight, so suites about other screens go straight through. qa/test_screentime.py tests the notice itself without this.
const v0=VIEWS.screentime;VIEWS.screentime=(app,prm)=>{if(SES.parent)kids().forEach(k=>{k.stAck={v:ST_VER,b:stBand(k),at:Date.now()}});return v0(app,prm)}}
