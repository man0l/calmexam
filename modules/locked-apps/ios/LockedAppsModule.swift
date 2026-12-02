import ExpoModulesCore
import FamilyControls
import ManagedSettings
import SwiftUI

public class LockedAppsModule: Module {
  public func definition() -> ModuleDefinition {
    Name("LockedApps")

    View(LockedAppsView.self) {
      Prop("tokens") { (view: LockedAppsView, tokens: [[String: String]]) in
        view.model.setTokens(tokens)
      }
      Prop("iconSize") { (view: LockedAppsView, size: Double) in
        view.model.iconSize = CGFloat(size)
      }
      Prop("showNames") { (view: LockedAppsView, show: Bool) in
        view.model.showNames = show
      }
      Prop("limit") { (view: LockedAppsView, limit: Int) in
        view.model.limit = limit
      }
    }
  }
}

class LockedAppsModel: ObservableObject {
  @Published var apps: [ApplicationToken] = []
  @Published var categories: [ActivityCategoryToken] = []
  @Published var iconSize: CGFloat = 44
  @Published var showNames = true
  @Published var limit = 8

  func setTokens(_ tokens: [[String: String]]) {
    var apps: [ApplicationToken] = []
    var categories: [ActivityCategoryToken] = []
    for info in tokens {
      guard let encoded = info["token"], let data = Data(base64Encoded: encoded) else { continue }
      switch info["type"] {
      case "app":
        if let token = try? JSONDecoder().decode(ApplicationToken.self, from: data) { apps.append(token) }
      case "category":
        if let token = try? JSONDecoder().decode(ActivityCategoryToken.self, from: data) { categories.append(token) }
      default:
        continue
      }
    }
    self.apps = apps
    self.categories = categories
  }
}

class LockedAppsView: ExpoView {
  let model = LockedAppsModel()
  private var host: UIHostingController<LockedAppsRow>?

  required init(appContext: AppContext? = nil) {
    super.init(appContext: appContext)
    clipsToBounds = false
    let hc = UIHostingController(rootView: LockedAppsRow(model: model))
    hc.view.backgroundColor = .clear
    addSubview(hc.view)
    host = hc
  }

  override func layoutSubviews() {
    super.layoutSubviews()
    host?.view.frame = bounds
  }
}

private let appleIconSize: CGFloat = 25

struct LockedTileStyle: LabelStyle {
  let size: CGFloat
  let showName: Bool

  func makeBody(configuration: Configuration) -> some View {
    VStack(spacing: 6) {
      configuration.icon
        .scaleEffect(size / appleIconSize)
        .frame(width: size, height: size)
      if showName {
        configuration.title
          .font(.caption)
          .lineLimit(1)
          .frame(width: size + 24)
      }
    }
  }
}

struct LockedAppsRow: View {
  @ObservedObject var model: LockedAppsModel

  var body: some View {
    let apps = Array(model.apps.prefix(model.limit))
    let categories = Array(model.categories.prefix(max(0, model.limit - apps.count)))
    let style = LockedTileStyle(size: model.iconSize, showName: model.showNames)
    HStack(alignment: .top, spacing: 16) {
      ForEach(apps, id: \.self) { token in
        Label(token).labelStyle(style)
      }
      ForEach(categories, id: \.self) { token in
        Label(token).labelStyle(style)
      }
    }
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    .environment(\.colorScheme, .dark)
  }
}
