
window.chrome.webview.addEventListener('message', (event) => 
    {
        let initialHTML = event.data;
        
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
                var editor = monaco.editor.create(container, {
                    value: initialHTML,      
                    language: 'html',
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
                        window.chrome.webview.postMessage(editor.getValue());
                    });

                new ResizeObserver(() => 
                    {
                        editor.layout({ width: container.clientWidth, height: container.clientHeight });
                    }).observe(document.body);
            });
    });