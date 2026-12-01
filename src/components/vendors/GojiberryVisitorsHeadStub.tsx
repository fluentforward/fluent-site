/**
 * Consent stub for Gojiberry visitor tracking (must run before wv.js).
 * Tracking starts only after window.GojiberryVisitors.init() is called from
 * applyVendorConsent when marketing cookies are granted.
 */
export function GojiberryVisitorsHeadStub() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html:
          'window.GojiberryVisitors=window.GojiberryVisitors||{init:function(){window.GojiberryVisitors.initCalled=true}};',
      }}
    />
  )
}