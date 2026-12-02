let editor = undefined;

function getMonacoData() 
{       
    let model = editor.getModel();
    return model.getValue();
};

function setMonacoData(type, data) 
{    
    let model = editor.getModel();
    monaco.editor.setModelLanguage(model, type);
    model.setValue(data);
};

function initMonaco()
{
    let baseURL = "https://monaco.example/"; 
    var monacoUrl = baseURL;
    let proxy = URL.createObjectURL(new Blob([`
                                                self.MonacoEnvironment = {
                                                    baseUrl: '${monacoUrl}'
                                                };
                                                importScripts('${monacoUrl}vs/base/worker/workerMain.js');
                                            `], { type: 'text/javascript' }));

    require.config({ paths: { 'vs': monacoUrl + '/vs' } });
    window.MonacoEnvironment = { getWorkerUrl: () => proxy };
                                
    require(["vs/editor/editor.main"], () => 
        {
            let container = document.getElementById('container');
            editor = monaco.editor.create(container, {
                value: '',      
                language: 'plaintext',
                theme: 'vs-dark',
                fontSize: '12px',
                minimap: { enabled: false },
                scrollbar: {
                                vertical: 'visible',
                                horizontal: 'visible'
                            },
                wordWrap: 'off'
            });

            editor.onDidChangeModelContent((e) => 
                {
                    // when we change the content, inform the host of the change.
                    chrome.webview.hostObjects.myHost.EventContentChanged();
                });

            new ResizeObserver(() => 
                {
                    editor.layout({ width: container.clientWidth, height: container.clientHeight });
                }).observe(document.body);

            chrome.webview.hostObjects.myHost.EventMonacoReady();
        });
}