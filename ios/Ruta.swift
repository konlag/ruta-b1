import SwiftUI
import WebKit

@main
struct Ruta: App {
    var body: some Scene {
        WindowGroup { LocalQuiz() }
    }
}

struct LocalQuiz: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView {
        let view = WKWebView()
        guard let url = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "web") else {
            fatalError("Missing web bundle")
        }
        view.loadFileURL(url, allowingReadAccessTo: url.deletingLastPathComponent())
        return view
    }
    func updateUIView(_ view: WKWebView, context: Context) {}
}
