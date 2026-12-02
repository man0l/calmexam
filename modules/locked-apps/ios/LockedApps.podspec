Pod::Spec.new do |s|
  s.name           = 'LockedApps'
  s.version        = '1.0.0'
  s.summary        = 'Shows the apps CalmLock locks with Apple-drawn icons and names'
  s.description    = 'Renders FamilyControls application and category tokens with Label(token) in the CalmLock night style'
  s.license        = 'UNLICENSED'
  s.author         = 'Balkanbit'
  s.homepage       = 'https://calmexam.com'
  s.platforms      = { :ios => '16.0' }
  s.swift_version  = '5.9'
  s.source         = { git: '' }
  s.static_framework = true

  s.dependency 'ExpoModulesCore'

  s.source_files = '**/*.{h,m,swift}'
end
