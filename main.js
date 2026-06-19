const { app, BrowserWindow } = require('electron');
const path = require('path');

// --- CHROMIUM ENGINE RAM OPTIMIZATIONS ---
// These switches must be set before the app is ready
app.commandLine.appendSwitch('js-flags', '--max-old-space-size=256'); 
app.commandLine.appendSwitch('disable-background-timer-throttling'); 
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('disable-component-update'); 

function createEngineWindow() {
    const mainWindow = new BrowserWindow({
        width: 1280,
        height: 720,
        minWidth: 1024,
        minHeight: 600,
        backgroundColor: '#14151b', 
        autoHideMenuBar: true, 
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
            webSecurity: true,
            backgroundThrottling: true,
            offscreen: false 
        }
    });

    mainWindow.loadFile(path.join(__dirname, 'index.html'));
    
    // Optional: Uncomment to open DevTools automatically for debugging
    // mainWindow.webContents.openDevTools();
}

app.whenReady().then(() => {
    // Trust certificates natively for IPTV stream stability
    app.on('certificate-error', (event, webContents, url, error, certificate, callback) => {
        event.preventDefault();
        callback(true);
    });

    createEngineWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createEngineWindow();
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});