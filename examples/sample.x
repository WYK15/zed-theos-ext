#import <UIKit/UIKit.h>

%group SpringBoardHooks
%hook SBApplicationController

%property (nonatomic, strong) NSString *displayName;

%new
- (void)handleTapGesture:(UITapGestureRecognizer *)gestureRecognizer {
    NSLog(@"Received tap: %@", gestureRecognizer);
    %orig;
}

- (id)applicationWithBundleIdentifier:(NSString *)bundleIdentifier {
    return %orig(bundleIdentifier);
}

%end
%end

%ctor {
    Class cls = %c(SBApplicationController);
    %init(SpringBoardHooks, SBApplicationController=cls);
}

