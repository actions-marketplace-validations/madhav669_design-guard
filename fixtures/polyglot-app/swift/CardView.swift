import SwiftUI

struct CardView: View {
  var body: some View {
    VStack {
      Image("hero")
      Button("Save") { }
        .foregroundColor(Color(hex: "#3b82f6"))
    }
  }
}
