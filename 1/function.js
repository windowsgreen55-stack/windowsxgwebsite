(function launchBytebeat() {
    const winID = 'bytebeat-window'; 
    const taskID = 'task-bytebeat';
    
    const existing = document.getElementById(winID);
    if (existing) existing.remove();

    const win = document.createElement('div');
    win.id = winID;
    win.className = 'window win-smooth-open';
    
    win.style.cssText = `
        width: 95vw; max-width: 600px; height: 450px; 
        position: fixed; top: 50%; left: 50%; 
        transform: translate(-50%, -50%); 
        display: flex; flex-direction: column; 
        z-index: 5000; border: 3px solid var(--xg-dark); 
        background: #000; box-shadow: 0px 0px 25px rgba(0,0,0,0.7);
        overflow: hidden;
    `;

    win.innerHTML = `
        <div class="window-header" style="background: linear-gradient(to bottom, var(--xg-main) 0%, var(--xg-dark) 100%); height: 34px; padding: 0 8px;" onpointerdown="dragStart(event, '${winID}')">
            <div style="display:flex; align-items:center; gap:8px; pointer-events:none;">
                <span style="color:white; font-family:Tahoma; font-size:12px; font-weight:bold; text-shadow:1px 1px #000;">Bytebeat Player</span>
            </div>
            <div class="win-btns" style="display:flex; gap:4px;">
                <div class="win-btn" style="background: #0055ff; border:1px solid white; color:white; width:24px; height:24px; font-family:Arial; font-size:14px; cursor:pointer; display:flex; align-items:center; justify-content:center;" onclick="toggleMaximize('${winID}')">□</div>
                <div class="win-btn" style="background:#cc3300; border:1px solid white; color:white; width:24px; height:24px; font-family:Arial; font-size:14px; cursor:pointer; display:flex; align-items:center; justify-content:center;" onclick="closeWindow('${winID}')">X</div>
            </div>
        </div>
        <iframe src="https://dollchan.net/bytebeat/#4AAAA+kXT0CixszNVK9HUBTM0tWF8EEtLA8QzNNFUA2JNAA" style="flex-grow:1; border:none; width:100%; background:black;"></iframe>
    `;

    document.getElementById('desktop').appendChild(win);
    
    // Show the taskbar item now that the window is open
    const taskItem = document.getElementById(taskID);
    if (taskItem) taskItem.style.display = 'flex';
})();

