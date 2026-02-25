(function () {
  const o = document.createElement("link").relList;
  if (o && o.supports && o.supports("modulepreload")) return;
  for (const d of document.querySelectorAll('link[rel="modulepreload"]')) c(d);
  new MutationObserver((d) => {
    for (const y of d)
      if (y.type === "childList")
        for (const b of y.addedNodes)
          b.tagName === "LINK" && b.rel === "modulepreload" && c(b);
  }).observe(document, { childList: !0, subtree: !0 });
  function s(d) {
    const y = {};
    return (
      d.integrity && (y.integrity = d.integrity),
      d.referrerPolicy && (y.referrerPolicy = d.referrerPolicy),
      d.crossOrigin === "use-credentials"
        ? (y.credentials = "include")
        : d.crossOrigin === "anonymous"
          ? (y.credentials = "omit")
          : (y.credentials = "same-origin"),
      y
    );
  }
  function c(d) {
    if (d.ep) return;
    d.ep = !0;
    const y = s(d);
    fetch(d.href, y);
  }
})();
function cv(f) {
  return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default")
    ? f.default
    : f;
}
var Cc = { exports: {} },
  Cu = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Pd;
function rv() {
  if (Pd) return Cu;
  Pd = 1;
  var f = Symbol.for("react.transitional.element"),
    o = Symbol.for("react.fragment");
  function s(c, d, y) {
    var b = null;
    if (
      (y !== void 0 && (b = "" + y),
      d.key !== void 0 && (b = "" + d.key),
      "key" in d)
    ) {
      y = {};
      for (var O in d) O !== "key" && (y[O] = d[O]);
    } else y = d;
    return (
      (d = y.ref),
      { $$typeof: f, type: c, key: b, ref: d !== void 0 ? d : null, props: y }
    );
  }
  return ((Cu.Fragment = o), (Cu.jsx = s), (Cu.jsxs = s), Cu);
}
var th;
function ov() {
  return (th || ((th = 1), (Cc.exports = rv())), Cc.exports);
}
var et = ov(),
  Uc = { exports: {} },
  F = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var eh;
function sv() {
  if (eh) return F;
  eh = 1;
  var f = Symbol.for("react.transitional.element"),
    o = Symbol.for("react.portal"),
    s = Symbol.for("react.fragment"),
    c = Symbol.for("react.strict_mode"),
    d = Symbol.for("react.profiler"),
    y = Symbol.for("react.consumer"),
    b = Symbol.for("react.context"),
    O = Symbol.for("react.forward_ref"),
    p = Symbol.for("react.suspense"),
    m = Symbol.for("react.memo"),
    _ = Symbol.for("react.lazy"),
    R = Symbol.for("react.activity"),
    H = Symbol.iterator;
  function G(g) {
    return g === null || typeof g != "object"
      ? null
      : ((g = (H && g[H]) || g["@@iterator"]),
        typeof g == "function" ? g : null);
  }
  var X = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    w = Object.assign,
    B = {};
  function q(g, N, Y) {
    ((this.props = g),
      (this.context = N),
      (this.refs = B),
      (this.updater = Y || X));
  }
  ((q.prototype.isReactComponent = {}),
    (q.prototype.setState = function (g, N) {
      if (typeof g != "object" && typeof g != "function" && g != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, g, N, "setState");
    }),
    (q.prototype.forceUpdate = function (g) {
      this.updater.enqueueForceUpdate(this, g, "forceUpdate");
    }));
  function L() {}
  L.prototype = q.prototype;
  function $(g, N, Y) {
    ((this.props = g),
      (this.context = N),
      (this.refs = B),
      (this.updater = Y || X));
  }
  var dt = ($.prototype = new L());
  ((dt.constructor = $), w(dt, q.prototype), (dt.isPureReactComponent = !0));
  var ct = Array.isArray;
  function Tt() {}
  var k = { H: null, A: null, T: null, S: null },
    jt = Object.prototype.hasOwnProperty;
  function Mt(g, N, Y) {
    var Z = Y.ref;
    return {
      $$typeof: f,
      type: g,
      key: N,
      ref: Z !== void 0 ? Z : null,
      props: Y,
    };
  }
  function ae(g, N) {
    return Mt(g.type, N, g.props);
  }
  function ue(g) {
    return typeof g == "object" && g !== null && g.$$typeof === f;
  }
  function Wt(g) {
    var N = { "=": "=0", ":": "=2" };
    return (
      "$" +
      g.replace(/[=:]/g, function (Y) {
        return N[Y];
      })
    );
  }
  var Cl = /\/+/g;
  function je(g, N) {
    return typeof g == "object" && g !== null && g.key != null
      ? Wt("" + g.key)
      : N.toString(36);
  }
  function Oe(g) {
    switch (g.status) {
      case "fulfilled":
        return g.value;
      case "rejected":
        throw g.reason;
      default:
        switch (
          (typeof g.status == "string"
            ? g.then(Tt, Tt)
            : ((g.status = "pending"),
              g.then(
                function (N) {
                  g.status === "pending" &&
                    ((g.status = "fulfilled"), (g.value = N));
                },
                function (N) {
                  g.status === "pending" &&
                    ((g.status = "rejected"), (g.reason = N));
                },
              )),
          g.status)
        ) {
          case "fulfilled":
            return g.value;
          case "rejected":
            throw g.reason;
        }
    }
    throw g;
  }
  function C(g, N, Y, Z, I) {
    var lt = typeof g;
    (lt === "undefined" || lt === "boolean") && (g = null);
    var ht = !1;
    if (g === null) ht = !0;
    else
      switch (lt) {
        case "bigint":
        case "string":
        case "number":
          ht = !0;
          break;
        case "object":
          switch (g.$$typeof) {
            case f:
            case o:
              ht = !0;
              break;
            case _:
              return ((ht = g._init), C(ht(g._payload), N, Y, Z, I));
          }
      }
    if (ht)
      return (
        (I = I(g)),
        (ht = Z === "" ? "." + je(g, 0) : Z),
        ct(I)
          ? ((Y = ""),
            ht != null && (Y = ht.replace(Cl, "$&/") + "/"),
            C(I, N, Y, "", function (ja) {
              return ja;
            }))
          : I != null &&
            (ue(I) &&
              (I = ae(
                I,
                Y +
                  (I.key == null || (g && g.key === I.key)
                    ? ""
                    : ("" + I.key).replace(Cl, "$&/") + "/") +
                  ht,
              )),
            N.push(I)),
        1
      );
    ht = 0;
    var Jt = Z === "" ? "." : Z + ":";
    if (ct(g))
      for (var Ct = 0; Ct < g.length; Ct++)
        ((Z = g[Ct]), (lt = Jt + je(Z, Ct)), (ht += C(Z, N, Y, lt, I)));
    else if (((Ct = G(g)), typeof Ct == "function"))
      for (g = Ct.call(g), Ct = 0; !(Z = g.next()).done; )
        ((Z = Z.value), (lt = Jt + je(Z, Ct++)), (ht += C(Z, N, Y, lt, I)));
    else if (lt === "object") {
      if (typeof g.then == "function") return C(Oe(g), N, Y, Z, I);
      throw (
        (N = String(g)),
        Error(
          "Objects are not valid as a React child (found: " +
            (N === "[object Object]"
              ? "object with keys {" + Object.keys(g).join(", ") + "}"
              : N) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return ht;
  }
  function j(g, N, Y) {
    if (g == null) return g;
    var Z = [],
      I = 0;
    return (
      C(g, Z, "", "", function (lt) {
        return N.call(Y, lt, I++);
      }),
      Z
    );
  }
  function W(g) {
    if (g._status === -1) {
      var N = g._result;
      ((N = N()),
        N.then(
          function (Y) {
            (g._status === 0 || g._status === -1) &&
              ((g._status = 1), (g._result = Y));
          },
          function (Y) {
            (g._status === 0 || g._status === -1) &&
              ((g._status = 2), (g._result = Y));
          },
        ),
        g._status === -1 && ((g._status = 0), (g._result = N)));
    }
    if (g._status === 1) return g._result.default;
    throw g._result;
  }
  var vt =
      typeof reportError == "function"
        ? reportError
        : function (g) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var N = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof g == "object" &&
                  g !== null &&
                  typeof g.message == "string"
                    ? String(g.message)
                    : String(g),
                error: g,
              });
              if (!window.dispatchEvent(N)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", g);
              return;
            }
            console.error(g);
          },
    bt = {
      map: j,
      forEach: function (g, N, Y) {
        j(
          g,
          function () {
            N.apply(this, arguments);
          },
          Y,
        );
      },
      count: function (g) {
        var N = 0;
        return (
          j(g, function () {
            N++;
          }),
          N
        );
      },
      toArray: function (g) {
        return (
          j(g, function (N) {
            return N;
          }) || []
        );
      },
      only: function (g) {
        if (!ue(g))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return g;
      },
    };
  return (
    (F.Activity = R),
    (F.Children = bt),
    (F.Component = q),
    (F.Fragment = s),
    (F.Profiler = d),
    (F.PureComponent = $),
    (F.StrictMode = c),
    (F.Suspense = p),
    (F.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = k),
    (F.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (g) {
        return k.H.useMemoCache(g);
      },
    }),
    (F.cache = function (g) {
      return function () {
        return g.apply(null, arguments);
      };
    }),
    (F.cacheSignal = function () {
      return null;
    }),
    (F.cloneElement = function (g, N, Y) {
      if (g == null)
        throw Error(
          "The argument must be a React element, but you passed " + g + ".",
        );
      var Z = w({}, g.props),
        I = g.key;
      if (N != null)
        for (lt in (N.key !== void 0 && (I = "" + N.key), N))
          !jt.call(N, lt) ||
            lt === "key" ||
            lt === "__self" ||
            lt === "__source" ||
            (lt === "ref" && N.ref === void 0) ||
            (Z[lt] = N[lt]);
      var lt = arguments.length - 2;
      if (lt === 1) Z.children = Y;
      else if (1 < lt) {
        for (var ht = Array(lt), Jt = 0; Jt < lt; Jt++)
          ht[Jt] = arguments[Jt + 2];
        Z.children = ht;
      }
      return Mt(g.type, I, Z);
    }),
    (F.createContext = function (g) {
      return (
        (g = {
          $$typeof: b,
          _currentValue: g,
          _currentValue2: g,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (g.Provider = g),
        (g.Consumer = { $$typeof: y, _context: g }),
        g
      );
    }),
    (F.createElement = function (g, N, Y) {
      var Z,
        I = {},
        lt = null;
      if (N != null)
        for (Z in (N.key !== void 0 && (lt = "" + N.key), N))
          jt.call(N, Z) &&
            Z !== "key" &&
            Z !== "__self" &&
            Z !== "__source" &&
            (I[Z] = N[Z]);
      var ht = arguments.length - 2;
      if (ht === 1) I.children = Y;
      else if (1 < ht) {
        for (var Jt = Array(ht), Ct = 0; Ct < ht; Ct++)
          Jt[Ct] = arguments[Ct + 2];
        I.children = Jt;
      }
      if (g && g.defaultProps)
        for (Z in ((ht = g.defaultProps), ht))
          I[Z] === void 0 && (I[Z] = ht[Z]);
      return Mt(g, lt, I);
    }),
    (F.createRef = function () {
      return { current: null };
    }),
    (F.forwardRef = function (g) {
      return { $$typeof: O, render: g };
    }),
    (F.isValidElement = ue),
    (F.lazy = function (g) {
      return { $$typeof: _, _payload: { _status: -1, _result: g }, _init: W };
    }),
    (F.memo = function (g, N) {
      return { $$typeof: m, type: g, compare: N === void 0 ? null : N };
    }),
    (F.startTransition = function (g) {
      var N = k.T,
        Y = {};
      k.T = Y;
      try {
        var Z = g(),
          I = k.S;
        (I !== null && I(Y, Z),
          typeof Z == "object" &&
            Z !== null &&
            typeof Z.then == "function" &&
            Z.then(Tt, vt));
      } catch (lt) {
        vt(lt);
      } finally {
        (N !== null && Y.types !== null && (N.types = Y.types), (k.T = N));
      }
    }),
    (F.unstable_useCacheRefresh = function () {
      return k.H.useCacheRefresh();
    }),
    (F.use = function (g) {
      return k.H.use(g);
    }),
    (F.useActionState = function (g, N, Y) {
      return k.H.useActionState(g, N, Y);
    }),
    (F.useCallback = function (g, N) {
      return k.H.useCallback(g, N);
    }),
    (F.useContext = function (g) {
      return k.H.useContext(g);
    }),
    (F.useDebugValue = function () {}),
    (F.useDeferredValue = function (g, N) {
      return k.H.useDeferredValue(g, N);
    }),
    (F.useEffect = function (g, N) {
      return k.H.useEffect(g, N);
    }),
    (F.useEffectEvent = function (g) {
      return k.H.useEffectEvent(g);
    }),
    (F.useId = function () {
      return k.H.useId();
    }),
    (F.useImperativeHandle = function (g, N, Y) {
      return k.H.useImperativeHandle(g, N, Y);
    }),
    (F.useInsertionEffect = function (g, N) {
      return k.H.useInsertionEffect(g, N);
    }),
    (F.useLayoutEffect = function (g, N) {
      return k.H.useLayoutEffect(g, N);
    }),
    (F.useMemo = function (g, N) {
      return k.H.useMemo(g, N);
    }),
    (F.useOptimistic = function (g, N) {
      return k.H.useOptimistic(g, N);
    }),
    (F.useReducer = function (g, N, Y) {
      return k.H.useReducer(g, N, Y);
    }),
    (F.useRef = function (g) {
      return k.H.useRef(g);
    }),
    (F.useState = function (g) {
      return k.H.useState(g);
    }),
    (F.useSyncExternalStore = function (g, N, Y) {
      return k.H.useSyncExternalStore(g, N, Y);
    }),
    (F.useTransition = function () {
      return k.H.useTransition();
    }),
    (F.version = "19.2.0"),
    F
  );
}
var lh;
function fi() {
  return (lh || ((lh = 1), (Uc.exports = sv())), Uc.exports);
}
var D = fi(),
  xc = { exports: {} },
  Uu = {},
  Nc = { exports: {} },
  Hc = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ah;
function dv() {
  return (
    ah ||
      ((ah = 1),
      (function (f) {
        function o(C, j) {
          var W = C.length;
          C.push(j);
          t: for (; 0 < W; ) {
            var vt = (W - 1) >>> 1,
              bt = C[vt];
            if (0 < d(bt, j)) ((C[vt] = j), (C[W] = bt), (W = vt));
            else break t;
          }
        }
        function s(C) {
          return C.length === 0 ? null : C[0];
        }
        function c(C) {
          if (C.length === 0) return null;
          var j = C[0],
            W = C.pop();
          if (W !== j) {
            C[0] = W;
            t: for (var vt = 0, bt = C.length, g = bt >>> 1; vt < g; ) {
              var N = 2 * (vt + 1) - 1,
                Y = C[N],
                Z = N + 1,
                I = C[Z];
              if (0 > d(Y, W))
                Z < bt && 0 > d(I, Y)
                  ? ((C[vt] = I), (C[Z] = W), (vt = Z))
                  : ((C[vt] = Y), (C[N] = W), (vt = N));
              else if (Z < bt && 0 > d(I, W))
                ((C[vt] = I), (C[Z] = W), (vt = Z));
              else break t;
            }
          }
          return j;
        }
        function d(C, j) {
          var W = C.sortIndex - j.sortIndex;
          return W !== 0 ? W : C.id - j.id;
        }
        if (
          ((f.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var y = performance;
          f.unstable_now = function () {
            return y.now();
          };
        } else {
          var b = Date,
            O = b.now();
          f.unstable_now = function () {
            return b.now() - O;
          };
        }
        var p = [],
          m = [],
          _ = 1,
          R = null,
          H = 3,
          G = !1,
          X = !1,
          w = !1,
          B = !1,
          q = typeof setTimeout == "function" ? setTimeout : null,
          L = typeof clearTimeout == "function" ? clearTimeout : null,
          $ = typeof setImmediate < "u" ? setImmediate : null;
        function dt(C) {
          for (var j = s(m); j !== null; ) {
            if (j.callback === null) c(m);
            else if (j.startTime <= C)
              (c(m), (j.sortIndex = j.expirationTime), o(p, j));
            else break;
            j = s(m);
          }
        }
        function ct(C) {
          if (((w = !1), dt(C), !X))
            if (s(p) !== null) ((X = !0), Tt || ((Tt = !0), Wt()));
            else {
              var j = s(m);
              j !== null && Oe(ct, j.startTime - C);
            }
        }
        var Tt = !1,
          k = -1,
          jt = 5,
          Mt = -1;
        function ae() {
          return B ? !0 : !(f.unstable_now() - Mt < jt);
        }
        function ue() {
          if (((B = !1), Tt)) {
            var C = f.unstable_now();
            Mt = C;
            var j = !0;
            try {
              t: {
                ((X = !1), w && ((w = !1), L(k), (k = -1)), (G = !0));
                var W = H;
                try {
                  e: {
                    for (
                      dt(C), R = s(p);
                      R !== null && !(R.expirationTime > C && ae());
                    ) {
                      var vt = R.callback;
                      if (typeof vt == "function") {
                        ((R.callback = null), (H = R.priorityLevel));
                        var bt = vt(R.expirationTime <= C);
                        if (((C = f.unstable_now()), typeof bt == "function")) {
                          ((R.callback = bt), dt(C), (j = !0));
                          break e;
                        }
                        (R === s(p) && c(p), dt(C));
                      } else c(p);
                      R = s(p);
                    }
                    if (R !== null) j = !0;
                    else {
                      var g = s(m);
                      (g !== null && Oe(ct, g.startTime - C), (j = !1));
                    }
                  }
                  break t;
                } finally {
                  ((R = null), (H = W), (G = !1));
                }
                j = void 0;
              }
            } finally {
              j ? Wt() : (Tt = !1);
            }
          }
        }
        var Wt;
        if (typeof $ == "function")
          Wt = function () {
            $(ue);
          };
        else if (typeof MessageChannel < "u") {
          var Cl = new MessageChannel(),
            je = Cl.port2;
          ((Cl.port1.onmessage = ue),
            (Wt = function () {
              je.postMessage(null);
            }));
        } else
          Wt = function () {
            q(ue, 0);
          };
        function Oe(C, j) {
          k = q(function () {
            C(f.unstable_now());
          }, j);
        }
        ((f.unstable_IdlePriority = 5),
          (f.unstable_ImmediatePriority = 1),
          (f.unstable_LowPriority = 4),
          (f.unstable_NormalPriority = 3),
          (f.unstable_Profiling = null),
          (f.unstable_UserBlockingPriority = 2),
          (f.unstable_cancelCallback = function (C) {
            C.callback = null;
          }),
          (f.unstable_forceFrameRate = function (C) {
            0 > C || 125 < C
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : (jt = 0 < C ? Math.floor(1e3 / C) : 5);
          }),
          (f.unstable_getCurrentPriorityLevel = function () {
            return H;
          }),
          (f.unstable_next = function (C) {
            switch (H) {
              case 1:
              case 2:
              case 3:
                var j = 3;
                break;
              default:
                j = H;
            }
            var W = H;
            H = j;
            try {
              return C();
            } finally {
              H = W;
            }
          }),
          (f.unstable_requestPaint = function () {
            B = !0;
          }),
          (f.unstable_runWithPriority = function (C, j) {
            switch (C) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                C = 3;
            }
            var W = H;
            H = C;
            try {
              return j();
            } finally {
              H = W;
            }
          }),
          (f.unstable_scheduleCallback = function (C, j, W) {
            var vt = f.unstable_now();
            switch (
              (typeof W == "object" && W !== null
                ? ((W = W.delay),
                  (W = typeof W == "number" && 0 < W ? vt + W : vt))
                : (W = vt),
              C)
            ) {
              case 1:
                var bt = -1;
                break;
              case 2:
                bt = 250;
                break;
              case 5:
                bt = 1073741823;
                break;
              case 4:
                bt = 1e4;
                break;
              default:
                bt = 5e3;
            }
            return (
              (bt = W + bt),
              (C = {
                id: _++,
                callback: j,
                priorityLevel: C,
                startTime: W,
                expirationTime: bt,
                sortIndex: -1,
              }),
              W > vt
                ? ((C.sortIndex = W),
                  o(m, C),
                  s(p) === null &&
                    C === s(m) &&
                    (w ? (L(k), (k = -1)) : (w = !0), Oe(ct, W - vt)))
                : ((C.sortIndex = bt),
                  o(p, C),
                  X || G || ((X = !0), Tt || ((Tt = !0), Wt()))),
              C
            );
          }),
          (f.unstable_shouldYield = ae),
          (f.unstable_wrapCallback = function (C) {
            var j = H;
            return function () {
              var W = H;
              H = j;
              try {
                return C.apply(this, arguments);
              } finally {
                H = W;
              }
            };
          }));
      })(Hc)),
    Hc
  );
}
var uh;
function hv() {
  return (uh || ((uh = 1), (Nc.exports = dv())), Nc.exports);
}
var Bc = { exports: {} },
  Kt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var nh;
function mv() {
  if (nh) return Kt;
  nh = 1;
  var f = fi();
  function o(p) {
    var m = "https://react.dev/errors/" + p;
    if (1 < arguments.length) {
      m += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var _ = 2; _ < arguments.length; _++)
        m += "&args[]=" + encodeURIComponent(arguments[_]);
    }
    return (
      "Minified React error #" +
      p +
      "; visit " +
      m +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function s() {}
  var c = {
      d: {
        f: s,
        r: function () {
          throw Error(o(522));
        },
        D: s,
        C: s,
        L: s,
        m: s,
        X: s,
        S: s,
        M: s,
      },
      p: 0,
      findDOMNode: null,
    },
    d = Symbol.for("react.portal");
  function y(p, m, _) {
    var R =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: d,
      key: R == null ? null : "" + R,
      children: p,
      containerInfo: m,
      implementation: _,
    };
  }
  var b = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function O(p, m) {
    if (p === "font") return "";
    if (typeof m == "string") return m === "use-credentials" ? m : "";
  }
  return (
    (Kt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c),
    (Kt.createPortal = function (p, m) {
      var _ =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!m || (m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11))
        throw Error(o(299));
      return y(p, m, null, _);
    }),
    (Kt.flushSync = function (p) {
      var m = b.T,
        _ = c.p;
      try {
        if (((b.T = null), (c.p = 2), p)) return p();
      } finally {
        ((b.T = m), (c.p = _), c.d.f());
      }
    }),
    (Kt.preconnect = function (p, m) {
      typeof p == "string" &&
        (m
          ? ((m = m.crossOrigin),
            (m =
              typeof m == "string"
                ? m === "use-credentials"
                  ? m
                  : ""
                : void 0))
          : (m = null),
        c.d.C(p, m));
    }),
    (Kt.prefetchDNS = function (p) {
      typeof p == "string" && c.d.D(p);
    }),
    (Kt.preinit = function (p, m) {
      if (typeof p == "string" && m && typeof m.as == "string") {
        var _ = m.as,
          R = O(_, m.crossOrigin),
          H = typeof m.integrity == "string" ? m.integrity : void 0,
          G = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
        _ === "style"
          ? c.d.S(p, typeof m.precedence == "string" ? m.precedence : void 0, {
              crossOrigin: R,
              integrity: H,
              fetchPriority: G,
            })
          : _ === "script" &&
            c.d.X(p, {
              crossOrigin: R,
              integrity: H,
              fetchPriority: G,
              nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            });
      }
    }),
    (Kt.preinitModule = function (p, m) {
      if (typeof p == "string")
        if (typeof m == "object" && m !== null) {
          if (m.as == null || m.as === "script") {
            var _ = O(m.as, m.crossOrigin);
            c.d.M(p, {
              crossOrigin: _,
              integrity: typeof m.integrity == "string" ? m.integrity : void 0,
              nonce: typeof m.nonce == "string" ? m.nonce : void 0,
            });
          }
        } else m == null && c.d.M(p);
    }),
    (Kt.preload = function (p, m) {
      if (
        typeof p == "string" &&
        typeof m == "object" &&
        m !== null &&
        typeof m.as == "string"
      ) {
        var _ = m.as,
          R = O(_, m.crossOrigin);
        c.d.L(p, _, {
          crossOrigin: R,
          integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          nonce: typeof m.nonce == "string" ? m.nonce : void 0,
          type: typeof m.type == "string" ? m.type : void 0,
          fetchPriority:
            typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
          referrerPolicy:
            typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0,
          imageSrcSet:
            typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0,
          imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0,
          media: typeof m.media == "string" ? m.media : void 0,
        });
      }
    }),
    (Kt.preloadModule = function (p, m) {
      if (typeof p == "string")
        if (m) {
          var _ = O(m.as, m.crossOrigin);
          c.d.m(p, {
            as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
            crossOrigin: _,
            integrity: typeof m.integrity == "string" ? m.integrity : void 0,
          });
        } else c.d.m(p);
    }),
    (Kt.requestFormReset = function (p) {
      c.d.r(p);
    }),
    (Kt.unstable_batchedUpdates = function (p, m) {
      return p(m);
    }),
    (Kt.useFormState = function (p, m, _) {
      return b.H.useFormState(p, m, _);
    }),
    (Kt.useFormStatus = function () {
      return b.H.useHostTransitionStatus();
    }),
    (Kt.version = "19.2.0"),
    Kt
  );
}
var ih;
function yv() {
  if (ih) return Bc.exports;
  ih = 1;
  function f() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (o) {
        console.error(o);
      }
  }
  return (f(), (Bc.exports = mv()), Bc.exports);
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var fh;
function vv() {
  if (fh) return Uu;
  fh = 1;
  var f = hv(),
    o = fi(),
    s = yv();
  function c(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        e += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function d(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function y(t) {
    var e = t,
      l = t;
    if (t.alternate) for (; e.return; ) e = e.return;
    else {
      t = e;
      do ((e = t), (e.flags & 4098) !== 0 && (l = e.return), (t = e.return));
      while (t);
    }
    return e.tag === 3 ? l : null;
  }
  function b(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function O(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function p(t) {
    if (y(t) !== t) throw Error(c(188));
  }
  function m(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = y(t)), e === null)) throw Error(c(188));
      return e !== t ? null : t;
    }
    for (var l = t, a = e; ; ) {
      var u = l.return;
      if (u === null) break;
      var n = u.alternate;
      if (n === null) {
        if (((a = u.return), a !== null)) {
          l = a;
          continue;
        }
        break;
      }
      if (u.child === n.child) {
        for (n = u.child; n; ) {
          if (n === l) return (p(u), t);
          if (n === a) return (p(u), e);
          n = n.sibling;
        }
        throw Error(c(188));
      }
      if (l.return !== a.return) ((l = u), (a = n));
      else {
        for (var i = !1, r = u.child; r; ) {
          if (r === l) {
            ((i = !0), (l = u), (a = n));
            break;
          }
          if (r === a) {
            ((i = !0), (a = u), (l = n));
            break;
          }
          r = r.sibling;
        }
        if (!i) {
          for (r = n.child; r; ) {
            if (r === l) {
              ((i = !0), (l = n), (a = u));
              break;
            }
            if (r === a) {
              ((i = !0), (a = n), (l = u));
              break;
            }
            r = r.sibling;
          }
          if (!i) throw Error(c(189));
        }
      }
      if (l.alternate !== a) throw Error(c(190));
    }
    if (l.tag !== 3) throw Error(c(188));
    return l.stateNode.current === l ? t : e;
  }
  function _(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (((e = _(t)), e !== null)) return e;
      t = t.sibling;
    }
    return null;
  }
  var R = Object.assign,
    H = Symbol.for("react.element"),
    G = Symbol.for("react.transitional.element"),
    X = Symbol.for("react.portal"),
    w = Symbol.for("react.fragment"),
    B = Symbol.for("react.strict_mode"),
    q = Symbol.for("react.profiler"),
    L = Symbol.for("react.consumer"),
    $ = Symbol.for("react.context"),
    dt = Symbol.for("react.forward_ref"),
    ct = Symbol.for("react.suspense"),
    Tt = Symbol.for("react.suspense_list"),
    k = Symbol.for("react.memo"),
    jt = Symbol.for("react.lazy"),
    Mt = Symbol.for("react.activity"),
    ae = Symbol.for("react.memo_cache_sentinel"),
    ue = Symbol.iterator;
  function Wt(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (ue && t[ue]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var Cl = Symbol.for("react.client.reference");
  function je(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Cl ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case w:
        return "Fragment";
      case q:
        return "Profiler";
      case B:
        return "StrictMode";
      case ct:
        return "Suspense";
      case Tt:
        return "SuspenseList";
      case Mt:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case X:
          return "Portal";
        case $:
          return t.displayName || "Context";
        case L:
          return (t._context.displayName || "Context") + ".Consumer";
        case dt:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case k:
          return (
            (e = t.displayName || null),
            e !== null ? e : je(t.type) || "Memo"
          );
        case jt:
          ((e = t._payload), (t = t._init));
          try {
            return je(t(e));
          } catch {}
      }
    return null;
  }
  var Oe = Array.isArray,
    C = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    j = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    W = { pending: !1, data: null, method: null, action: null },
    vt = [],
    bt = -1;
  function g(t) {
    return { current: t };
  }
  function N(t) {
    0 > bt || ((t.current = vt[bt]), (vt[bt] = null), bt--);
  }
  function Y(t, e) {
    (bt++, (vt[bt] = t.current), (t.current = e));
  }
  var Z = g(null),
    I = g(null),
    lt = g(null),
    ht = g(null);
  function Jt(t, e) {
    switch ((Y(lt, e), Y(I, t), Y(Z, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Td(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          ((e = Td(e)), (t = zd(e, t)));
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    (N(Z), Y(Z, t));
  }
  function Ct() {
    (N(Z), N(I), N(lt));
  }
  function ja(t) {
    t.memoizedState !== null && Y(ht, t);
    var e = Z.current,
      l = zd(e, t.type);
    e !== l && (Y(I, t), Y(Z, l));
  }
  function Yu(t) {
    (I.current === t && (N(Z), N(I)),
      ht.current === t && (N(ht), (_u._currentValue = W)));
  }
  var si, Fc;
  function Ul(t) {
    if (si === void 0)
      try {
        throw Error();
      } catch (l) {
        var e = l.stack.trim().match(/\n( *(at )?)/);
        ((si = (e && e[1]) || ""),
          (Fc =
            -1 <
            l.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < l.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      si +
      t +
      Fc
    );
  }
  var di = !1;
  function hi(t, e) {
    if (!t || di) return "";
    di = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var x = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(x.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(x, []);
                } catch (A) {
                  var z = A;
                }
                Reflect.construct(t, [], x);
              } else {
                try {
                  x.call();
                } catch (A) {
                  z = A;
                }
                t.call(x.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (A) {
                z = A;
              }
              (x = t()) &&
                typeof x.catch == "function" &&
                x.catch(function () {});
            }
          } catch (A) {
            if (A && z && typeof A.stack == "string") return [A.stack, z.stack];
          }
          return [null, null];
        },
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name",
      );
      u &&
        u.configurable &&
        Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var n = a.DetermineComponentFrameRoot(),
        i = n[0],
        r = n[1];
      if (i && r) {
        var h = i.split(`
`),
          T = r.split(`
`);
        for (
          u = a = 0;
          a < h.length && !h[a].includes("DetermineComponentFrameRoot");
        )
          a++;
        for (; u < T.length && !T[u].includes("DetermineComponentFrameRoot"); )
          u++;
        if (a === h.length || u === T.length)
          for (
            a = h.length - 1, u = T.length - 1;
            1 <= a && 0 <= u && h[a] !== T[u];
          )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (h[a] !== T[u]) {
            if (a !== 1 || u !== 1)
              do
                if ((a--, u--, 0 > u || h[a] !== T[u])) {
                  var M =
                    `
` + h[a].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      M.includes("<anonymous>") &&
                      (M = M.replace("<anonymous>", t.displayName)),
                    M
                  );
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      ((di = !1), (Error.prepareStackTrace = l));
    }
    return (l = t ? t.displayName || t.name : "") ? Ul(l) : "";
  }
  function Lh(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Ul(t.type);
      case 16:
        return Ul("Lazy");
      case 13:
        return t.child !== e && e !== null
          ? Ul("Suspense Fallback")
          : Ul("Suspense");
      case 19:
        return Ul("SuspenseList");
      case 0:
      case 15:
        return hi(t.type, !1);
      case 11:
        return hi(t.type.render, !1);
      case 1:
        return hi(t.type, !0);
      case 31:
        return Ul("Activity");
      default:
        return "";
    }
  }
  function Ic(t) {
    try {
      var e = "",
        l = null;
      do ((e += Lh(t, l)), (l = t), (t = t.return));
      while (t);
      return e;
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      );
    }
  }
  var mi = Object.prototype.hasOwnProperty,
    yi = f.unstable_scheduleCallback,
    vi = f.unstable_cancelCallback,
    Gh = f.unstable_shouldYield,
    Xh = f.unstable_requestPaint,
    ne = f.unstable_now,
    Qh = f.unstable_getCurrentPriorityLevel,
    Pc = f.unstable_ImmediatePriority,
    tr = f.unstable_UserBlockingPriority,
    Lu = f.unstable_NormalPriority,
    Zh = f.unstable_LowPriority,
    er = f.unstable_IdlePriority,
    Vh = f.log,
    wh = f.unstable_setDisableYieldValue,
    Ya = null,
    ie = null;
  function ul(t) {
    if (
      (typeof Vh == "function" && wh(t),
      ie && typeof ie.setStrictMode == "function")
    )
      try {
        ie.setStrictMode(Ya, t);
      } catch {}
  }
  var fe = Math.clz32 ? Math.clz32 : $h,
    Kh = Math.log,
    Jh = Math.LN2;
  function $h(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((Kh(t) / Jh) | 0)) | 0);
  }
  var Gu = 256,
    Xu = 262144,
    Qu = 4194304;
  function xl(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function Zu(t, e, l) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var u = 0,
      n = t.suspendedLanes,
      i = t.pingedLanes;
    t = t.warmLanes;
    var r = a & 134217727;
    return (
      r !== 0
        ? ((a = r & ~n),
          a !== 0
            ? (u = xl(a))
            : ((i &= r),
              i !== 0
                ? (u = xl(i))
                : l || ((l = r & ~t), l !== 0 && (u = xl(l)))))
        : ((r = a & ~n),
          r !== 0
            ? (u = xl(r))
            : i !== 0
              ? (u = xl(i))
              : l || ((l = a & ~t), l !== 0 && (u = xl(l)))),
      u === 0
        ? 0
        : e !== 0 &&
            e !== u &&
            (e & n) === 0 &&
            ((n = u & -u),
            (l = e & -e),
            n >= l || (n === 32 && (l & 4194048) !== 0))
          ? e
          : u
    );
  }
  function La(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Wh(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function lr() {
    var t = Qu;
    return ((Qu <<= 1), (Qu & 62914560) === 0 && (Qu = 4194304), t);
  }
  function gi(t) {
    for (var e = [], l = 0; 31 > l; l++) e.push(t);
    return e;
  }
  function Ga(t, e) {
    ((t.pendingLanes |= e),
      e !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
  }
  function kh(t, e, l, a, u, n) {
    var i = t.pendingLanes;
    ((t.pendingLanes = l),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= l),
      (t.entangledLanes &= l),
      (t.errorRecoveryDisabledLanes &= l),
      (t.shellSuspendCounter = 0));
    var r = t.entanglements,
      h = t.expirationTimes,
      T = t.hiddenUpdates;
    for (l = i & ~l; 0 < l; ) {
      var M = 31 - fe(l),
        x = 1 << M;
      ((r[M] = 0), (h[M] = -1));
      var z = T[M];
      if (z !== null)
        for (T[M] = null, M = 0; M < z.length; M++) {
          var A = z[M];
          A !== null && (A.lane &= -536870913);
        }
      l &= ~x;
    }
    (a !== 0 && ar(t, a, 0),
      n !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= n & ~(i & ~e)));
  }
  function ar(t, e, l) {
    ((t.pendingLanes |= e), (t.suspendedLanes &= ~e));
    var a = 31 - fe(e);
    ((t.entangledLanes |= e),
      (t.entanglements[a] = t.entanglements[a] | 1073741824 | (l & 261930)));
  }
  function ur(t, e) {
    var l = (t.entangledLanes |= e);
    for (t = t.entanglements; l; ) {
      var a = 31 - fe(l),
        u = 1 << a;
      ((u & e) | (t[a] & e) && (t[a] |= e), (l &= ~u));
    }
  }
  function nr(t, e) {
    var l = e & -e;
    return (
      (l = (l & 42) !== 0 ? 1 : pi(l)),
      (l & (t.suspendedLanes | e)) !== 0 ? 0 : l
    );
  }
  function pi(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Si(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function ir() {
    var t = j.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : Kd(t.type));
  }
  function fr(t, e) {
    var l = j.p;
    try {
      return ((j.p = t), e());
    } finally {
      j.p = l;
    }
  }
  var nl = Math.random().toString(36).slice(2),
    Xt = "__reactFiber$" + nl,
    kt = "__reactProps$" + nl,
    Fl = "__reactContainer$" + nl,
    bi = "__reactEvents$" + nl,
    Fh = "__reactListeners$" + nl,
    Ih = "__reactHandles$" + nl,
    cr = "__reactResources$" + nl,
    Xa = "__reactMarker$" + nl;
  function Ei(t) {
    (delete t[Xt], delete t[kt], delete t[bi], delete t[Fh], delete t[Ih]);
  }
  function Il(t) {
    var e = t[Xt];
    if (e) return e;
    for (var l = t.parentNode; l; ) {
      if ((e = l[Fl] || l[Xt])) {
        if (
          ((l = e.alternate),
          e.child !== null || (l !== null && l.child !== null))
        )
          for (t = Cd(t); t !== null; ) {
            if ((l = t[Xt])) return l;
            t = Cd(t);
          }
        return e;
      }
      ((t = l), (l = t.parentNode));
    }
    return null;
  }
  function Pl(t) {
    if ((t = t[Xt] || t[Fl])) {
      var e = t.tag;
      if (
        e === 5 ||
        e === 6 ||
        e === 13 ||
        e === 31 ||
        e === 26 ||
        e === 27 ||
        e === 3
      )
        return t;
    }
    return null;
  }
  function Qa(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(c(33));
  }
  function ta(t) {
    var e = t[cr];
    return (
      e ||
        (e = t[cr] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function Lt(t) {
    t[Xa] = !0;
  }
  var rr = new Set(),
    or = {};
  function Nl(t, e) {
    (ea(t, e), ea(t + "Capture", e));
  }
  function ea(t, e) {
    for (or[t] = e, t = 0; t < e.length; t++) rr.add(e[t]);
  }
  var Ph = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    sr = {},
    dr = {};
  function tm(t) {
    return mi.call(dr, t)
      ? !0
      : mi.call(sr, t)
        ? !1
        : Ph.test(t)
          ? (dr[t] = !0)
          : ((sr[t] = !0), !1);
  }
  function Vu(t, e, l) {
    if (tm(e))
      if (l === null) t.removeAttribute(e);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, "" + l);
      }
  }
  function wu(t, e, l) {
    if (l === null) t.removeAttribute(e);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, "" + l);
    }
  }
  function Ye(t, e, l, a) {
    if (a === null) t.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttributeNS(e, l, "" + a);
    }
  }
  function ye(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function hr(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function em(t, e, l) {
    var a = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
    if (
      !t.hasOwnProperty(e) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var u = a.get,
        n = a.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return u.call(this);
          },
          set: function (i) {
            ((l = "" + i), n.call(this, i));
          },
        }),
        Object.defineProperty(t, e, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return l;
          },
          setValue: function (i) {
            l = "" + i;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[e]);
          },
        }
      );
    }
  }
  function Ti(t) {
    if (!t._valueTracker) {
      var e = hr(t) ? "checked" : "value";
      t._valueTracker = em(t, e, "" + t[e]);
    }
  }
  function mr(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var l = e.getValue(),
      a = "";
    return (
      t && (a = hr(t) ? (t.checked ? "true" : "false") : t.value),
      (t = a),
      t !== l ? (e.setValue(t), !0) : !1
    );
  }
  function Ku(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var lm = /[\n"\\]/g;
  function ve(t) {
    return t.replace(lm, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function zi(t, e, l, a, u, n, i, r) {
    ((t.name = ""),
      i != null &&
      typeof i != "function" &&
      typeof i != "symbol" &&
      typeof i != "boolean"
        ? (t.type = i)
        : t.removeAttribute("type"),
      e != null
        ? i === "number"
          ? ((e === 0 && t.value === "") || t.value != e) &&
            (t.value = "" + ye(e))
          : t.value !== "" + ye(e) && (t.value = "" + ye(e))
        : (i !== "submit" && i !== "reset") || t.removeAttribute("value"),
      e != null
        ? Ai(t, i, ye(e))
        : l != null
          ? Ai(t, i, ye(l))
          : a != null && t.removeAttribute("value"),
      u == null && n != null && (t.defaultChecked = !!n),
      u != null &&
        (t.checked = u && typeof u != "function" && typeof u != "symbol"),
      r != null &&
      typeof r != "function" &&
      typeof r != "symbol" &&
      typeof r != "boolean"
        ? (t.name = "" + ye(r))
        : t.removeAttribute("name"));
  }
  function yr(t, e, l, a, u, n, i, r) {
    if (
      (n != null &&
        typeof n != "function" &&
        typeof n != "symbol" &&
        typeof n != "boolean" &&
        (t.type = n),
      e != null || l != null)
    ) {
      if (!((n !== "submit" && n !== "reset") || e != null)) {
        Ti(t);
        return;
      }
      ((l = l != null ? "" + ye(l) : ""),
        (e = e != null ? "" + ye(e) : l),
        r || e === t.value || (t.value = e),
        (t.defaultValue = e));
    }
    ((a = a ?? u),
      (a = typeof a != "function" && typeof a != "symbol" && !!a),
      (t.checked = r ? t.checked : !!a),
      (t.defaultChecked = !!a),
      i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean" &&
        (t.name = i),
      Ti(t));
  }
  function Ai(t, e, l) {
    (e === "number" && Ku(t.ownerDocument) === t) ||
      t.defaultValue === "" + l ||
      (t.defaultValue = "" + l);
  }
  function la(t, e, l, a) {
    if (((t = t.options), e)) {
      e = {};
      for (var u = 0; u < l.length; u++) e["$" + l[u]] = !0;
      for (l = 0; l < t.length; l++)
        ((u = e.hasOwnProperty("$" + t[l].value)),
          t[l].selected !== u && (t[l].selected = u),
          u && a && (t[l].defaultSelected = !0));
    } else {
      for (l = "" + ye(l), e = null, u = 0; u < t.length; u++) {
        if (t[u].value === l) {
          ((t[u].selected = !0), a && (t[u].defaultSelected = !0));
          return;
        }
        e !== null || t[u].disabled || (e = t[u]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function vr(t, e, l) {
    if (
      e != null &&
      ((e = "" + ye(e)), e !== t.value && (t.value = e), l == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = l != null ? "" + ye(l) : "";
  }
  function gr(t, e, l, a) {
    if (e == null) {
      if (a != null) {
        if (l != null) throw Error(c(92));
        if (Oe(a)) {
          if (1 < a.length) throw Error(c(93));
          a = a[0];
        }
        l = a;
      }
      (l == null && (l = ""), (e = l));
    }
    ((l = ye(e)),
      (t.defaultValue = l),
      (a = t.textContent),
      a === l && a !== "" && a !== null && (t.value = a),
      Ti(t));
  }
  function aa(t, e) {
    if (e) {
      var l = t.firstChild;
      if (l && l === t.lastChild && l.nodeType === 3) {
        l.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var am = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function pr(t, e, l) {
    var a = e.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === ""
      ? a
        ? t.setProperty(e, "")
        : e === "float"
          ? (t.cssFloat = "")
          : (t[e] = "")
      : a
        ? t.setProperty(e, l)
        : typeof l != "number" || l === 0 || am.has(e)
          ? e === "float"
            ? (t.cssFloat = l)
            : (t[e] = ("" + l).trim())
          : (t[e] = l + "px");
  }
  function Sr(t, e, l) {
    if (e != null && typeof e != "object") throw Error(c(62));
    if (((t = t.style), l != null)) {
      for (var a in l)
        !l.hasOwnProperty(a) ||
          (e != null && e.hasOwnProperty(a)) ||
          (a.indexOf("--") === 0
            ? t.setProperty(a, "")
            : a === "float"
              ? (t.cssFloat = "")
              : (t[a] = ""));
      for (var u in e)
        ((a = e[u]), e.hasOwnProperty(u) && l[u] !== a && pr(t, u, a));
    } else for (var n in e) e.hasOwnProperty(n) && pr(t, n, e[n]);
  }
  function Oi(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var um = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    nm =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ju(t) {
    return nm.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  function Le() {}
  var _i = null;
  function Mi(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var ua = null,
    na = null;
  function br(t) {
    var e = Pl(t);
    if (e && (t = e.stateNode)) {
      var l = t[kt] || null;
      t: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (zi(
              t,
              l.value,
              l.defaultValue,
              l.defaultValue,
              l.checked,
              l.defaultChecked,
              l.type,
              l.name,
            ),
            (e = l.name),
            l.type === "radio" && e != null)
          ) {
            for (l = t; l.parentNode; ) l = l.parentNode;
            for (
              l = l.querySelectorAll(
                'input[name="' + ve("" + e) + '"][type="radio"]',
              ),
                e = 0;
              e < l.length;
              e++
            ) {
              var a = l[e];
              if (a !== t && a.form === t.form) {
                var u = a[kt] || null;
                if (!u) throw Error(c(90));
                zi(
                  a,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name,
                );
              }
            }
            for (e = 0; e < l.length; e++)
              ((a = l[e]), a.form === t.form && mr(a));
          }
          break t;
        case "textarea":
          vr(t, l.value, l.defaultValue);
          break t;
        case "select":
          ((e = l.value), e != null && la(t, !!l.multiple, e, !1));
      }
    }
  }
  var Di = !1;
  function Er(t, e, l) {
    if (Di) return t(e, l);
    Di = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (
        ((Di = !1),
        (ua !== null || na !== null) &&
          (Bn(), ua && ((e = ua), (t = na), (na = ua = null), br(e), t)))
      )
        for (e = 0; e < t.length; e++) br(t[e]);
    }
  }
  function Za(t, e) {
    var l = t.stateNode;
    if (l === null) return null;
    var a = l[kt] || null;
    if (a === null) return null;
    l = a[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((a = !a.disabled) ||
          ((t = t.type),
          (a = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !a));
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (l && typeof l != "function") throw Error(c(231, e, typeof l));
    return l;
  }
  var Ge = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Ri = !1;
  if (Ge)
    try {
      var Va = {};
      (Object.defineProperty(Va, "passive", {
        get: function () {
          Ri = !0;
        },
      }),
        window.addEventListener("test", Va, Va),
        window.removeEventListener("test", Va, Va));
    } catch {
      Ri = !1;
    }
  var il = null,
    Ci = null,
    $u = null;
  function Tr() {
    if ($u) return $u;
    var t,
      e = Ci,
      l = e.length,
      a,
      u = "value" in il ? il.value : il.textContent,
      n = u.length;
    for (t = 0; t < l && e[t] === u[t]; t++);
    var i = l - t;
    for (a = 1; a <= i && e[l - a] === u[n - a]; a++);
    return ($u = u.slice(t, 1 < a ? 1 - a : void 0));
  }
  function Wu(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function ku() {
    return !0;
  }
  function zr() {
    return !1;
  }
  function Ft(t) {
    function e(l, a, u, n, i) {
      ((this._reactName = l),
        (this._targetInst = u),
        (this.type = a),
        (this.nativeEvent = n),
        (this.target = i),
        (this.currentTarget = null));
      for (var r in t)
        t.hasOwnProperty(r) && ((l = t[r]), (this[r] = l ? l(n) : n[r]));
      return (
        (this.isDefaultPrevented = (
          n.defaultPrevented != null ? n.defaultPrevented : n.returnValue === !1
        )
          ? ku
          : zr),
        (this.isPropagationStopped = zr),
        this
      );
    }
    return (
      R(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = ku));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = ku));
        },
        persist: function () {},
        isPersistent: ku,
      }),
      e
    );
  }
  var Hl = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Fu = Ft(Hl),
    wa = R({}, Hl, { view: 0, detail: 0 }),
    im = Ft(wa),
    Ui,
    xi,
    Ka,
    Iu = R({}, wa, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Hi,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== Ka &&
              (Ka && t.type === "mousemove"
                ? ((Ui = t.screenX - Ka.screenX), (xi = t.screenY - Ka.screenY))
                : (xi = Ui = 0),
              (Ka = t)),
            Ui);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : xi;
      },
    }),
    Ar = Ft(Iu),
    fm = R({}, Iu, { dataTransfer: 0 }),
    cm = Ft(fm),
    rm = R({}, wa, { relatedTarget: 0 }),
    Ni = Ft(rm),
    om = R({}, Hl, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    sm = Ft(om),
    dm = R({}, Hl, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    hm = Ft(dm),
    mm = R({}, Hl, { data: 0 }),
    Or = Ft(mm),
    ym = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    vm = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    gm = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function pm(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = gm[t])
        ? !!e[t]
        : !1;
  }
  function Hi() {
    return pm;
  }
  var Sm = R({}, wa, {
      key: function (t) {
        if (t.key) {
          var e = ym[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = Wu(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? vm[t.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Hi,
      charCode: function (t) {
        return t.type === "keypress" ? Wu(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? Wu(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    bm = Ft(Sm),
    Em = R({}, Iu, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    _r = Ft(Em),
    Tm = R({}, wa, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Hi,
    }),
    zm = Ft(Tm),
    Am = R({}, Hl, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Om = Ft(Am),
    _m = R({}, Iu, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
            ? -t.wheelDeltaX
            : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
            ? -t.wheelDeltaY
            : "wheelDelta" in t
              ? -t.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Mm = Ft(_m),
    Dm = R({}, Hl, { newState: 0, oldState: 0 }),
    Rm = Ft(Dm),
    Cm = [9, 13, 27, 32],
    Bi = Ge && "CompositionEvent" in window,
    Ja = null;
  Ge && "documentMode" in document && (Ja = document.documentMode);
  var Um = Ge && "TextEvent" in window && !Ja,
    Mr = Ge && (!Bi || (Ja && 8 < Ja && 11 >= Ja)),
    Dr = " ",
    Rr = !1;
  function Cr(t, e) {
    switch (t) {
      case "keyup":
        return Cm.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Ur(t) {
    return (
      (t = t.detail),
      typeof t == "object" && "data" in t ? t.data : null
    );
  }
  var ia = !1;
  function xm(t, e) {
    switch (t) {
      case "compositionend":
        return Ur(e);
      case "keypress":
        return e.which !== 32 ? null : ((Rr = !0), Dr);
      case "textInput":
        return ((t = e.data), t === Dr && Rr ? null : t);
      default:
        return null;
    }
  }
  function Nm(t, e) {
    if (ia)
      return t === "compositionend" || (!Bi && Cr(t, e))
        ? ((t = Tr()), ($u = Ci = il = null), (ia = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
          if (e.char && 1 < e.char.length) return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Mr && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var Hm = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function xr(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!Hm[t.type] : e === "textarea";
  }
  function Nr(t, e, l, a) {
    (ua ? (na ? na.push(a) : (na = [a])) : (ua = a),
      (e = Qn(e, "onChange")),
      0 < e.length &&
        ((l = new Fu("onChange", "change", null, l, a)),
        t.push({ event: l, listeners: e })));
  }
  var $a = null,
    Wa = null;
  function Bm(t) {
    vd(t, 0);
  }
  function Pu(t) {
    var e = Qa(t);
    if (mr(e)) return t;
  }
  function Hr(t, e) {
    if (t === "change") return e;
  }
  var Br = !1;
  if (Ge) {
    var qi;
    if (Ge) {
      var ji = "oninput" in document;
      if (!ji) {
        var qr = document.createElement("div");
        (qr.setAttribute("oninput", "return;"),
          (ji = typeof qr.oninput == "function"));
      }
      qi = ji;
    } else qi = !1;
    Br = qi && (!document.documentMode || 9 < document.documentMode);
  }
  function jr() {
    $a && ($a.detachEvent("onpropertychange", Yr), (Wa = $a = null));
  }
  function Yr(t) {
    if (t.propertyName === "value" && Pu(Wa)) {
      var e = [];
      (Nr(e, Wa, t, Mi(t)), Er(Bm, e));
    }
  }
  function qm(t, e, l) {
    t === "focusin"
      ? (jr(), ($a = e), (Wa = l), $a.attachEvent("onpropertychange", Yr))
      : t === "focusout" && jr();
  }
  function jm(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Pu(Wa);
  }
  function Ym(t, e) {
    if (t === "click") return Pu(e);
  }
  function Lm(t, e) {
    if (t === "input" || t === "change") return Pu(e);
  }
  function Gm(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var ce = typeof Object.is == "function" ? Object.is : Gm;
  function ka(t, e) {
    if (ce(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var l = Object.keys(t),
      a = Object.keys(e);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var u = l[a];
      if (!mi.call(e, u) || !ce(t[u], e[u])) return !1;
    }
    return !0;
  }
  function Lr(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Gr(t, e) {
    var l = Lr(t);
    t = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (((a = t + l.textContent.length), t <= e && a >= e))
          return { node: l, offset: e - t };
        t = a;
      }
      t: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break t;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Lr(l);
    }
  }
  function Xr(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
            ? Xr(t, e.parentNode)
            : "contains" in t
              ? t.contains(e)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(e) & 16)
                : !1
      : !1;
  }
  function Qr(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var e = Ku(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var l = typeof e.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) t = e.contentWindow;
      else break;
      e = Ku(t.document);
    }
    return e;
  }
  function Yi(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      e &&
      ((e === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        e === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var Xm = Ge && "documentMode" in document && 11 >= document.documentMode,
    fa = null,
    Li = null,
    Fa = null,
    Gi = !1;
  function Zr(t, e, l) {
    var a =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Gi ||
      fa == null ||
      fa !== Ku(a) ||
      ((a = fa),
      "selectionStart" in a && Yi(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = (
            (a.ownerDocument && a.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset,
          })),
      (Fa && ka(Fa, a)) ||
        ((Fa = a),
        (a = Qn(Li, "onSelect")),
        0 < a.length &&
          ((e = new Fu("onSelect", "select", null, e, l)),
          t.push({ event: e, listeners: a }),
          (e.target = fa))));
  }
  function Bl(t, e) {
    var l = {};
    return (
      (l[t.toLowerCase()] = e.toLowerCase()),
      (l["Webkit" + t] = "webkit" + e),
      (l["Moz" + t] = "moz" + e),
      l
    );
  }
  var ca = {
      animationend: Bl("Animation", "AnimationEnd"),
      animationiteration: Bl("Animation", "AnimationIteration"),
      animationstart: Bl("Animation", "AnimationStart"),
      transitionrun: Bl("Transition", "TransitionRun"),
      transitionstart: Bl("Transition", "TransitionStart"),
      transitioncancel: Bl("Transition", "TransitionCancel"),
      transitionend: Bl("Transition", "TransitionEnd"),
    },
    Xi = {},
    Vr = {};
  Ge &&
    ((Vr = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete ca.animationend.animation,
      delete ca.animationiteration.animation,
      delete ca.animationstart.animation),
    "TransitionEvent" in window || delete ca.transitionend.transition);
  function ql(t) {
    if (Xi[t]) return Xi[t];
    if (!ca[t]) return t;
    var e = ca[t],
      l;
    for (l in e) if (e.hasOwnProperty(l) && l in Vr) return (Xi[t] = e[l]);
    return t;
  }
  var wr = ql("animationend"),
    Kr = ql("animationiteration"),
    Jr = ql("animationstart"),
    Qm = ql("transitionrun"),
    Zm = ql("transitionstart"),
    Vm = ql("transitioncancel"),
    $r = ql("transitionend"),
    Wr = new Map(),
    Qi =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  Qi.push("scrollEnd");
  function _e(t, e) {
    (Wr.set(t, e), Nl(e, [t]));
  }
  var tn =
      typeof reportError == "function"
        ? reportError
        : function (t) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var e = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof t == "object" &&
                  t !== null &&
                  typeof t.message == "string"
                    ? String(t.message)
                    : String(t),
                error: t,
              });
              if (!window.dispatchEvent(e)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", t);
              return;
            }
            console.error(t);
          },
    ge = [],
    ra = 0,
    Zi = 0;
  function en() {
    for (var t = ra, e = (Zi = ra = 0); e < t; ) {
      var l = ge[e];
      ge[e++] = null;
      var a = ge[e];
      ge[e++] = null;
      var u = ge[e];
      ge[e++] = null;
      var n = ge[e];
      if (((ge[e++] = null), a !== null && u !== null)) {
        var i = a.pending;
        (i === null ? (u.next = u) : ((u.next = i.next), (i.next = u)),
          (a.pending = u));
      }
      n !== 0 && kr(l, u, n);
    }
  }
  function ln(t, e, l, a) {
    ((ge[ra++] = t),
      (ge[ra++] = e),
      (ge[ra++] = l),
      (ge[ra++] = a),
      (Zi |= a),
      (t.lanes |= a),
      (t = t.alternate),
      t !== null && (t.lanes |= a));
  }
  function Vi(t, e, l, a) {
    return (ln(t, e, l, a), an(t));
  }
  function jl(t, e) {
    return (ln(t, null, null, e), an(t));
  }
  function kr(t, e, l) {
    t.lanes |= l;
    var a = t.alternate;
    a !== null && (a.lanes |= l);
    for (var u = !1, n = t.return; n !== null; )
      ((n.childLanes |= l),
        (a = n.alternate),
        a !== null && (a.childLanes |= l),
        n.tag === 22 &&
          ((t = n.stateNode), t === null || t._visibility & 1 || (u = !0)),
        (t = n),
        (n = n.return));
    return t.tag === 3
      ? ((n = t.stateNode),
        u &&
          e !== null &&
          ((u = 31 - fe(l)),
          (t = n.hiddenUpdates),
          (a = t[u]),
          a === null ? (t[u] = [e]) : a.push(e),
          (e.lane = l | 536870912)),
        n)
      : null;
  }
  function an(t) {
    if (50 < Su) throw ((Su = 0), (tc = null), Error(c(185)));
    for (var e = t.return; e !== null; ) ((t = e), (e = t.return));
    return t.tag === 3 ? t.stateNode : null;
  }
  var oa = {};
  function wm(t, e, l, a) {
    ((this.tag = t),
      (this.key = l),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = e),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function re(t, e, l, a) {
    return new wm(t, e, l, a);
  }
  function wi(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function Xe(t, e) {
    var l = t.alternate;
    return (
      l === null
        ? ((l = re(t.tag, e, t.key, t.mode)),
          (l.elementType = t.elementType),
          (l.type = t.type),
          (l.stateNode = t.stateNode),
          (l.alternate = t),
          (t.alternate = l))
        : ((l.pendingProps = e),
          (l.type = t.type),
          (l.flags = 0),
          (l.subtreeFlags = 0),
          (l.deletions = null)),
      (l.flags = t.flags & 65011712),
      (l.childLanes = t.childLanes),
      (l.lanes = t.lanes),
      (l.child = t.child),
      (l.memoizedProps = t.memoizedProps),
      (l.memoizedState = t.memoizedState),
      (l.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (l.dependencies =
        e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (l.sibling = t.sibling),
      (l.index = t.index),
      (l.ref = t.ref),
      (l.refCleanup = t.refCleanup),
      l
    );
  }
  function Fr(t, e) {
    t.flags &= 65011714;
    var l = t.alternate;
    return (
      l === null
        ? ((t.childLanes = 0),
          (t.lanes = e),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = l.childLanes),
          (t.lanes = l.lanes),
          (t.child = l.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = l.memoizedProps),
          (t.memoizedState = l.memoizedState),
          (t.updateQueue = l.updateQueue),
          (t.type = l.type),
          (e = l.dependencies),
          (t.dependencies =
            e === null
              ? null
              : { lanes: e.lanes, firstContext: e.firstContext })),
      t
    );
  }
  function un(t, e, l, a, u, n) {
    var i = 0;
    if (((a = t), typeof t == "function")) wi(t) && (i = 1);
    else if (typeof t == "string")
      i = ky(t, l, Z.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
          ? 27
          : 5;
    else
      t: switch (t) {
        case Mt:
          return (
            (t = re(31, l, e, u)),
            (t.elementType = Mt),
            (t.lanes = n),
            t
          );
        case w:
          return Yl(l.children, u, n, e);
        case B:
          ((i = 8), (u |= 24));
          break;
        case q:
          return (
            (t = re(12, l, e, u | 2)),
            (t.elementType = q),
            (t.lanes = n),
            t
          );
        case ct:
          return (
            (t = re(13, l, e, u)),
            (t.elementType = ct),
            (t.lanes = n),
            t
          );
        case Tt:
          return (
            (t = re(19, l, e, u)),
            (t.elementType = Tt),
            (t.lanes = n),
            t
          );
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case $:
                i = 10;
                break t;
              case L:
                i = 9;
                break t;
              case dt:
                i = 11;
                break t;
              case k:
                i = 14;
                break t;
              case jt:
                ((i = 16), (a = null));
                break t;
            }
          ((i = 29),
            (l = Error(c(130, t === null ? "null" : typeof t, ""))),
            (a = null));
      }
    return (
      (e = re(i, l, e, u)),
      (e.elementType = t),
      (e.type = a),
      (e.lanes = n),
      e
    );
  }
  function Yl(t, e, l, a) {
    return ((t = re(7, t, a, e)), (t.lanes = l), t);
  }
  function Ki(t, e, l) {
    return ((t = re(6, t, null, e)), (t.lanes = l), t);
  }
  function Ir(t) {
    var e = re(18, null, null, 0);
    return ((e.stateNode = t), e);
  }
  function Ji(t, e, l) {
    return (
      (e = re(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = l),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  var Pr = new WeakMap();
  function pe(t, e) {
    if (typeof t == "object" && t !== null) {
      var l = Pr.get(t);
      return l !== void 0
        ? l
        : ((e = { value: t, source: e, stack: Ic(e) }), Pr.set(t, e), e);
    }
    return { value: t, source: e, stack: Ic(e) };
  }
  var sa = [],
    da = 0,
    nn = null,
    Ia = 0,
    Se = [],
    be = 0,
    fl = null,
    Ce = 1,
    Ue = "";
  function Qe(t, e) {
    ((sa[da++] = Ia), (sa[da++] = nn), (nn = t), (Ia = e));
  }
  function to(t, e, l) {
    ((Se[be++] = Ce), (Se[be++] = Ue), (Se[be++] = fl), (fl = t));
    var a = Ce;
    t = Ue;
    var u = 32 - fe(a) - 1;
    ((a &= ~(1 << u)), (l += 1));
    var n = 32 - fe(e) + u;
    if (30 < n) {
      var i = u - (u % 5);
      ((n = (a & ((1 << i) - 1)).toString(32)),
        (a >>= i),
        (u -= i),
        (Ce = (1 << (32 - fe(e) + u)) | (l << u) | a),
        (Ue = n + t));
    } else ((Ce = (1 << n) | (l << u) | a), (Ue = t));
  }
  function $i(t) {
    t.return !== null && (Qe(t, 1), to(t, 1, 0));
  }
  function Wi(t) {
    for (; t === nn; )
      ((nn = sa[--da]), (sa[da] = null), (Ia = sa[--da]), (sa[da] = null));
    for (; t === fl; )
      ((fl = Se[--be]),
        (Se[be] = null),
        (Ue = Se[--be]),
        (Se[be] = null),
        (Ce = Se[--be]),
        (Se[be] = null));
  }
  function eo(t, e) {
    ((Se[be++] = Ce),
      (Se[be++] = Ue),
      (Se[be++] = fl),
      (Ce = e.id),
      (Ue = e.overflow),
      (fl = t));
  }
  var Qt = null,
    zt = null,
    ft = !1,
    cl = null,
    Ee = !1,
    ki = Error(c(519));
  function rl(t) {
    var e = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        "",
      ),
    );
    throw (Pa(pe(e, t)), ki);
  }
  function lo(t) {
    var e = t.stateNode,
      l = t.type,
      a = t.memoizedProps;
    switch (((e[Xt] = t), (e[kt] = a), l)) {
      case "dialog":
        (ut("cancel", e), ut("close", e));
        break;
      case "iframe":
      case "object":
      case "embed":
        ut("load", e);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Eu.length; l++) ut(Eu[l], e);
        break;
      case "source":
        ut("error", e);
        break;
      case "img":
      case "image":
      case "link":
        (ut("error", e), ut("load", e));
        break;
      case "details":
        ut("toggle", e);
        break;
      case "input":
        (ut("invalid", e),
          yr(
            e,
            a.value,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name,
            !0,
          ));
        break;
      case "select":
        ut("invalid", e);
        break;
      case "textarea":
        (ut("invalid", e), gr(e, a.value, a.defaultValue, a.children));
    }
    ((l = a.children),
      (typeof l != "string" && typeof l != "number" && typeof l != "bigint") ||
      e.textContent === "" + l ||
      a.suppressHydrationWarning === !0 ||
      bd(e.textContent, l)
        ? (a.popover != null && (ut("beforetoggle", e), ut("toggle", e)),
          a.onScroll != null && ut("scroll", e),
          a.onScrollEnd != null && ut("scrollend", e),
          a.onClick != null && (e.onclick = Le),
          (e = !0))
        : (e = !1),
      e || rl(t, !0));
  }
  function ao(t) {
    for (Qt = t.return; Qt; )
      switch (Qt.tag) {
        case 5:
        case 31:
        case 13:
          Ee = !1;
          return;
        case 27:
        case 3:
          Ee = !0;
          return;
        default:
          Qt = Qt.return;
      }
  }
  function ha(t) {
    if (t !== Qt) return !1;
    if (!ft) return (ao(t), (ft = !0), !1);
    var e = t.tag,
      l;
    if (
      ((l = e !== 3 && e !== 27) &&
        ((l = e === 5) &&
          ((l = t.type),
          (l =
            !(l !== "form" && l !== "button") || yc(t.type, t.memoizedProps))),
        (l = !l)),
      l && zt && rl(t),
      ao(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(c(317));
      zt = Rd(t);
    } else if (e === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(c(317));
      zt = Rd(t);
    } else
      e === 27
        ? ((e = zt), zl(t.type) ? ((t = bc), (bc = null), (zt = t)) : (zt = e))
        : (zt = Qt ? ze(t.stateNode.nextSibling) : null);
    return !0;
  }
  function Ll() {
    ((zt = Qt = null), (ft = !1));
  }
  function Fi() {
    var t = cl;
    return (
      t !== null &&
        (ee === null ? (ee = t) : ee.push.apply(ee, t), (cl = null)),
      t
    );
  }
  function Pa(t) {
    cl === null ? (cl = [t]) : cl.push(t);
  }
  var Ii = g(null),
    Gl = null,
    Ze = null;
  function ol(t, e, l) {
    (Y(Ii, e._currentValue), (e._currentValue = l));
  }
  function Ve(t) {
    ((t._currentValue = Ii.current), N(Ii));
  }
  function Pi(t, e, l) {
    for (; t !== null; ) {
      var a = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), a !== null && (a.childLanes |= e))
          : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e),
        t === l)
      )
        break;
      t = t.return;
    }
  }
  function tf(t, e, l, a) {
    var u = t.child;
    for (u !== null && (u.return = t); u !== null; ) {
      var n = u.dependencies;
      if (n !== null) {
        var i = u.child;
        n = n.firstContext;
        t: for (; n !== null; ) {
          var r = n;
          n = u;
          for (var h = 0; h < e.length; h++)
            if (r.context === e[h]) {
              ((n.lanes |= l),
                (r = n.alternate),
                r !== null && (r.lanes |= l),
                Pi(n.return, l, t),
                a || (i = null));
              break t;
            }
          n = r.next;
        }
      } else if (u.tag === 18) {
        if (((i = u.return), i === null)) throw Error(c(341));
        ((i.lanes |= l),
          (n = i.alternate),
          n !== null && (n.lanes |= l),
          Pi(i, l, t),
          (i = null));
      } else i = u.child;
      if (i !== null) i.return = u;
      else
        for (i = u; i !== null; ) {
          if (i === t) {
            i = null;
            break;
          }
          if (((u = i.sibling), u !== null)) {
            ((u.return = i.return), (i = u));
            break;
          }
          i = i.return;
        }
      u = i;
    }
  }
  function ma(t, e, l, a) {
    t = null;
    for (var u = e, n = !1; u !== null; ) {
      if (!n) {
        if ((u.flags & 524288) !== 0) n = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var i = u.alternate;
        if (i === null) throw Error(c(387));
        if (((i = i.memoizedProps), i !== null)) {
          var r = u.type;
          ce(u.pendingProps.value, i.value) ||
            (t !== null ? t.push(r) : (t = [r]));
        }
      } else if (u === ht.current) {
        if (((i = u.alternate), i === null)) throw Error(c(387));
        i.memoizedState.memoizedState !== u.memoizedState.memoizedState &&
          (t !== null ? t.push(_u) : (t = [_u]));
      }
      u = u.return;
    }
    (t !== null && tf(e, t, l, a), (e.flags |= 262144));
  }
  function fn(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!ce(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function Xl(t) {
    ((Gl = t),
      (Ze = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null));
  }
  function Zt(t) {
    return uo(Gl, t);
  }
  function cn(t, e) {
    return (Gl === null && Xl(t), uo(t, e));
  }
  function uo(t, e) {
    var l = e._currentValue;
    if (((e = { context: e, memoizedValue: l, next: null }), Ze === null)) {
      if (t === null) throw Error(c(308));
      ((Ze = e),
        (t.dependencies = { lanes: 0, firstContext: e }),
        (t.flags |= 524288));
    } else Ze = Ze.next = e;
    return l;
  }
  var Km =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              e = (this.signal = {
                aborted: !1,
                addEventListener: function (l, a) {
                  t.push(a);
                },
              });
            this.abort = function () {
              ((e.aborted = !0),
                t.forEach(function (l) {
                  return l();
                }));
            };
          },
    Jm = f.unstable_scheduleCallback,
    $m = f.unstable_NormalPriority,
    Nt = {
      $$typeof: $,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function ef() {
    return { controller: new Km(), data: new Map(), refCount: 0 };
  }
  function tu(t) {
    (t.refCount--,
      t.refCount === 0 &&
        Jm($m, function () {
          t.controller.abort();
        }));
  }
  var eu = null,
    lf = 0,
    ya = 0,
    va = null;
  function Wm(t, e) {
    if (eu === null) {
      var l = (eu = []);
      ((lf = 0),
        (ya = ic()),
        (va = {
          status: "pending",
          value: void 0,
          then: function (a) {
            l.push(a);
          },
        }));
    }
    return (lf++, e.then(no, no), e);
  }
  function no() {
    if (--lf === 0 && eu !== null) {
      va !== null && (va.status = "fulfilled");
      var t = eu;
      ((eu = null), (ya = 0), (va = null));
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function km(t, e) {
    var l = [],
      a = {
        status: "pending",
        value: null,
        reason: null,
        then: function (u) {
          l.push(u);
        },
      };
    return (
      t.then(
        function () {
          ((a.status = "fulfilled"), (a.value = e));
          for (var u = 0; u < l.length; u++) (0, l[u])(e);
        },
        function (u) {
          for (a.status = "rejected", a.reason = u, u = 0; u < l.length; u++)
            (0, l[u])(void 0);
        },
      ),
      a
    );
  }
  var io = C.S;
  C.S = function (t, e) {
    ((Vs = ne()),
      typeof e == "object" &&
        e !== null &&
        typeof e.then == "function" &&
        Wm(t, e),
      io !== null && io(t, e));
  };
  var Ql = g(null);
  function af() {
    var t = Ql.current;
    return t !== null ? t : Et.pooledCache;
  }
  function rn(t, e) {
    e === null ? Y(Ql, Ql.current) : Y(Ql, e.pool);
  }
  function fo() {
    var t = af();
    return t === null ? null : { parent: Nt._currentValue, pool: t };
  }
  var ga = Error(c(460)),
    uf = Error(c(474)),
    on = Error(c(542)),
    sn = { then: function () {} };
  function co(t) {
    return ((t = t.status), t === "fulfilled" || t === "rejected");
  }
  function ro(t, e, l) {
    switch (
      ((l = t[l]),
      l === void 0 ? t.push(e) : l !== e && (e.then(Le, Le), (e = l)),
      e.status)
    ) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw ((t = e.reason), so(t), t);
      default:
        if (typeof e.status == "string") e.then(Le, Le);
        else {
          if (((t = Et), t !== null && 100 < t.shellSuspendCounter))
            throw Error(c(482));
          ((t = e),
            (t.status = "pending"),
            t.then(
              function (a) {
                if (e.status === "pending") {
                  var u = e;
                  ((u.status = "fulfilled"), (u.value = a));
                }
              },
              function (a) {
                if (e.status === "pending") {
                  var u = e;
                  ((u.status = "rejected"), (u.reason = a));
                }
              },
            ));
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw ((t = e.reason), so(t), t);
        }
        throw ((Vl = e), ga);
    }
  }
  function Zl(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function"
        ? ((Vl = l), ga)
        : l;
    }
  }
  var Vl = null;
  function oo() {
    if (Vl === null) throw Error(c(459));
    var t = Vl;
    return ((Vl = null), t);
  }
  function so(t) {
    if (t === ga || t === on) throw Error(c(483));
  }
  var pa = null,
    lu = 0;
  function dn(t) {
    var e = lu;
    return ((lu += 1), pa === null && (pa = []), ro(pa, t, e));
  }
  function au(t, e) {
    ((e = e.props.ref), (t.ref = e !== void 0 ? e : null));
  }
  function hn(t, e) {
    throw e.$$typeof === H
      ? Error(c(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          c(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t,
          ),
        ));
  }
  function ho(t) {
    function e(S, v) {
      if (t) {
        var E = S.deletions;
        E === null ? ((S.deletions = [v]), (S.flags |= 16)) : E.push(v);
      }
    }
    function l(S, v) {
      if (!t) return null;
      for (; v !== null; ) (e(S, v), (v = v.sibling));
      return null;
    }
    function a(S) {
      for (var v = new Map(); S !== null; )
        (S.key !== null ? v.set(S.key, S) : v.set(S.index, S), (S = S.sibling));
      return v;
    }
    function u(S, v) {
      return ((S = Xe(S, v)), (S.index = 0), (S.sibling = null), S);
    }
    function n(S, v, E) {
      return (
        (S.index = E),
        t
          ? ((E = S.alternate),
            E !== null
              ? ((E = E.index), E < v ? ((S.flags |= 67108866), v) : E)
              : ((S.flags |= 67108866), v))
          : ((S.flags |= 1048576), v)
      );
    }
    function i(S) {
      return (t && S.alternate === null && (S.flags |= 67108866), S);
    }
    function r(S, v, E, U) {
      return v === null || v.tag !== 6
        ? ((v = Ki(E, S.mode, U)), (v.return = S), v)
        : ((v = u(v, E)), (v.return = S), v);
    }
    function h(S, v, E, U) {
      var K = E.type;
      return K === w
        ? M(S, v, E.props.children, U, E.key)
        : v !== null &&
            (v.elementType === K ||
              (typeof K == "object" &&
                K !== null &&
                K.$$typeof === jt &&
                Zl(K) === v.type))
          ? ((v = u(v, E.props)), au(v, E), (v.return = S), v)
          : ((v = un(E.type, E.key, E.props, null, S.mode, U)),
            au(v, E),
            (v.return = S),
            v);
    }
    function T(S, v, E, U) {
      return v === null ||
        v.tag !== 4 ||
        v.stateNode.containerInfo !== E.containerInfo ||
        v.stateNode.implementation !== E.implementation
        ? ((v = Ji(E, S.mode, U)), (v.return = S), v)
        : ((v = u(v, E.children || [])), (v.return = S), v);
    }
    function M(S, v, E, U, K) {
      return v === null || v.tag !== 7
        ? ((v = Yl(E, S.mode, U, K)), (v.return = S), v)
        : ((v = u(v, E)), (v.return = S), v);
    }
    function x(S, v, E) {
      if (
        (typeof v == "string" && v !== "") ||
        typeof v == "number" ||
        typeof v == "bigint"
      )
        return ((v = Ki("" + v, S.mode, E)), (v.return = S), v);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case G:
            return (
              (E = un(v.type, v.key, v.props, null, S.mode, E)),
              au(E, v),
              (E.return = S),
              E
            );
          case X:
            return ((v = Ji(v, S.mode, E)), (v.return = S), v);
          case jt:
            return ((v = Zl(v)), x(S, v, E));
        }
        if (Oe(v) || Wt(v))
          return ((v = Yl(v, S.mode, E, null)), (v.return = S), v);
        if (typeof v.then == "function") return x(S, dn(v), E);
        if (v.$$typeof === $) return x(S, cn(S, v), E);
        hn(S, v);
      }
      return null;
    }
    function z(S, v, E, U) {
      var K = v !== null ? v.key : null;
      if (
        (typeof E == "string" && E !== "") ||
        typeof E == "number" ||
        typeof E == "bigint"
      )
        return K !== null ? null : r(S, v, "" + E, U);
      if (typeof E == "object" && E !== null) {
        switch (E.$$typeof) {
          case G:
            return E.key === K ? h(S, v, E, U) : null;
          case X:
            return E.key === K ? T(S, v, E, U) : null;
          case jt:
            return ((E = Zl(E)), z(S, v, E, U));
        }
        if (Oe(E) || Wt(E)) return K !== null ? null : M(S, v, E, U, null);
        if (typeof E.then == "function") return z(S, v, dn(E), U);
        if (E.$$typeof === $) return z(S, v, cn(S, E), U);
        hn(S, E);
      }
      return null;
    }
    function A(S, v, E, U, K) {
      if (
        (typeof U == "string" && U !== "") ||
        typeof U == "number" ||
        typeof U == "bigint"
      )
        return ((S = S.get(E) || null), r(v, S, "" + U, K));
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case G:
            return (
              (S = S.get(U.key === null ? E : U.key) || null),
              h(v, S, U, K)
            );
          case X:
            return (
              (S = S.get(U.key === null ? E : U.key) || null),
              T(v, S, U, K)
            );
          case jt:
            return ((U = Zl(U)), A(S, v, E, U, K));
        }
        if (Oe(U) || Wt(U))
          return ((S = S.get(E) || null), M(v, S, U, K, null));
        if (typeof U.then == "function") return A(S, v, E, dn(U), K);
        if (U.$$typeof === $) return A(S, v, E, cn(v, U), K);
        hn(v, U);
      }
      return null;
    }
    function Q(S, v, E, U) {
      for (
        var K = null, rt = null, V = v, tt = (v = 0), it = null;
        V !== null && tt < E.length;
        tt++
      ) {
        V.index > tt ? ((it = V), (V = null)) : (it = V.sibling);
        var ot = z(S, V, E[tt], U);
        if (ot === null) {
          V === null && (V = it);
          break;
        }
        (t && V && ot.alternate === null && e(S, V),
          (v = n(ot, v, tt)),
          rt === null ? (K = ot) : (rt.sibling = ot),
          (rt = ot),
          (V = it));
      }
      if (tt === E.length) return (l(S, V), ft && Qe(S, tt), K);
      if (V === null) {
        for (; tt < E.length; tt++)
          ((V = x(S, E[tt], U)),
            V !== null &&
              ((v = n(V, v, tt)),
              rt === null ? (K = V) : (rt.sibling = V),
              (rt = V)));
        return (ft && Qe(S, tt), K);
      }
      for (V = a(V); tt < E.length; tt++)
        ((it = A(V, S, tt, E[tt], U)),
          it !== null &&
            (t &&
              it.alternate !== null &&
              V.delete(it.key === null ? tt : it.key),
            (v = n(it, v, tt)),
            rt === null ? (K = it) : (rt.sibling = it),
            (rt = it)));
      return (
        t &&
          V.forEach(function (Dl) {
            return e(S, Dl);
          }),
        ft && Qe(S, tt),
        K
      );
    }
    function J(S, v, E, U) {
      if (E == null) throw Error(c(151));
      for (
        var K = null, rt = null, V = v, tt = (v = 0), it = null, ot = E.next();
        V !== null && !ot.done;
        tt++, ot = E.next()
      ) {
        V.index > tt ? ((it = V), (V = null)) : (it = V.sibling);
        var Dl = z(S, V, ot.value, U);
        if (Dl === null) {
          V === null && (V = it);
          break;
        }
        (t && V && Dl.alternate === null && e(S, V),
          (v = n(Dl, v, tt)),
          rt === null ? (K = Dl) : (rt.sibling = Dl),
          (rt = Dl),
          (V = it));
      }
      if (ot.done) return (l(S, V), ft && Qe(S, tt), K);
      if (V === null) {
        for (; !ot.done; tt++, ot = E.next())
          ((ot = x(S, ot.value, U)),
            ot !== null &&
              ((v = n(ot, v, tt)),
              rt === null ? (K = ot) : (rt.sibling = ot),
              (rt = ot)));
        return (ft && Qe(S, tt), K);
      }
      for (V = a(V); !ot.done; tt++, ot = E.next())
        ((ot = A(V, S, tt, ot.value, U)),
          ot !== null &&
            (t &&
              ot.alternate !== null &&
              V.delete(ot.key === null ? tt : ot.key),
            (v = n(ot, v, tt)),
            rt === null ? (K = ot) : (rt.sibling = ot),
            (rt = ot)));
      return (
        t &&
          V.forEach(function (fv) {
            return e(S, fv);
          }),
        ft && Qe(S, tt),
        K
      );
    }
    function St(S, v, E, U) {
      if (
        (typeof E == "object" &&
          E !== null &&
          E.type === w &&
          E.key === null &&
          (E = E.props.children),
        typeof E == "object" && E !== null)
      ) {
        switch (E.$$typeof) {
          case G:
            t: {
              for (var K = E.key; v !== null; ) {
                if (v.key === K) {
                  if (((K = E.type), K === w)) {
                    if (v.tag === 7) {
                      (l(S, v.sibling),
                        (U = u(v, E.props.children)),
                        (U.return = S),
                        (S = U));
                      break t;
                    }
                  } else if (
                    v.elementType === K ||
                    (typeof K == "object" &&
                      K !== null &&
                      K.$$typeof === jt &&
                      Zl(K) === v.type)
                  ) {
                    (l(S, v.sibling),
                      (U = u(v, E.props)),
                      au(U, E),
                      (U.return = S),
                      (S = U));
                    break t;
                  }
                  l(S, v);
                  break;
                } else e(S, v);
                v = v.sibling;
              }
              E.type === w
                ? ((U = Yl(E.props.children, S.mode, U, E.key)),
                  (U.return = S),
                  (S = U))
                : ((U = un(E.type, E.key, E.props, null, S.mode, U)),
                  au(U, E),
                  (U.return = S),
                  (S = U));
            }
            return i(S);
          case X:
            t: {
              for (K = E.key; v !== null; ) {
                if (v.key === K)
                  if (
                    v.tag === 4 &&
                    v.stateNode.containerInfo === E.containerInfo &&
                    v.stateNode.implementation === E.implementation
                  ) {
                    (l(S, v.sibling),
                      (U = u(v, E.children || [])),
                      (U.return = S),
                      (S = U));
                    break t;
                  } else {
                    l(S, v);
                    break;
                  }
                else e(S, v);
                v = v.sibling;
              }
              ((U = Ji(E, S.mode, U)), (U.return = S), (S = U));
            }
            return i(S);
          case jt:
            return ((E = Zl(E)), St(S, v, E, U));
        }
        if (Oe(E)) return Q(S, v, E, U);
        if (Wt(E)) {
          if (((K = Wt(E)), typeof K != "function")) throw Error(c(150));
          return ((E = K.call(E)), J(S, v, E, U));
        }
        if (typeof E.then == "function") return St(S, v, dn(E), U);
        if (E.$$typeof === $) return St(S, v, cn(S, E), U);
        hn(S, E);
      }
      return (typeof E == "string" && E !== "") ||
        typeof E == "number" ||
        typeof E == "bigint"
        ? ((E = "" + E),
          v !== null && v.tag === 6
            ? (l(S, v.sibling), (U = u(v, E)), (U.return = S), (S = U))
            : (l(S, v), (U = Ki(E, S.mode, U)), (U.return = S), (S = U)),
          i(S))
        : l(S, v);
    }
    return function (S, v, E, U) {
      try {
        lu = 0;
        var K = St(S, v, E, U);
        return ((pa = null), K);
      } catch (V) {
        if (V === ga || V === on) throw V;
        var rt = re(29, V, null, S.mode);
        return ((rt.lanes = U), (rt.return = S), rt);
      } finally {
      }
    };
  }
  var wl = ho(!0),
    mo = ho(!1),
    sl = !1;
  function nf(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function ff(t, e) {
    ((t = t.updateQueue),
      e.updateQueue === t &&
        (e.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null,
        }));
  }
  function dl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function hl(t, e, l) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (st & 2) !== 0)) {
      var u = a.pending;
      return (
        u === null ? (e.next = e) : ((e.next = u.next), (u.next = e)),
        (a.pending = e),
        (e = an(t)),
        kr(t, null, l),
        e
      );
    }
    return (ln(t, a, e, l), an(t));
  }
  function uu(t, e, l) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (l & 4194048) !== 0))
    ) {
      var a = e.lanes;
      ((a &= t.pendingLanes), (l |= a), (e.lanes = l), ur(t, l));
    }
  }
  function cf(t, e) {
    var l = t.updateQueue,
      a = t.alternate;
    if (a !== null && ((a = a.updateQueue), l === a)) {
      var u = null,
        n = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var i = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null,
          };
          (n === null ? (u = n = i) : (n = n.next = i), (l = l.next));
        } while (l !== null);
        n === null ? (u = n = e) : (n = n.next = e);
      } else u = n = e;
      ((l = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: n,
        shared: a.shared,
        callbacks: a.callbacks,
      }),
        (t.updateQueue = l));
      return;
    }
    ((t = l.lastBaseUpdate),
      t === null ? (l.firstBaseUpdate = e) : (t.next = e),
      (l.lastBaseUpdate = e));
  }
  var rf = !1;
  function nu() {
    if (rf) {
      var t = va;
      if (t !== null) throw t;
    }
  }
  function iu(t, e, l, a) {
    rf = !1;
    var u = t.updateQueue;
    sl = !1;
    var n = u.firstBaseUpdate,
      i = u.lastBaseUpdate,
      r = u.shared.pending;
    if (r !== null) {
      u.shared.pending = null;
      var h = r,
        T = h.next;
      ((h.next = null), i === null ? (n = T) : (i.next = T), (i = h));
      var M = t.alternate;
      M !== null &&
        ((M = M.updateQueue),
        (r = M.lastBaseUpdate),
        r !== i &&
          (r === null ? (M.firstBaseUpdate = T) : (r.next = T),
          (M.lastBaseUpdate = h)));
    }
    if (n !== null) {
      var x = u.baseState;
      ((i = 0), (M = T = h = null), (r = n));
      do {
        var z = r.lane & -536870913,
          A = z !== r.lane;
        if (A ? (nt & z) === z : (a & z) === z) {
          (z !== 0 && z === ya && (rf = !0),
            M !== null &&
              (M = M.next =
                {
                  lane: 0,
                  tag: r.tag,
                  payload: r.payload,
                  callback: null,
                  next: null,
                }));
          t: {
            var Q = t,
              J = r;
            z = e;
            var St = l;
            switch (J.tag) {
              case 1:
                if (((Q = J.payload), typeof Q == "function")) {
                  x = Q.call(St, x, z);
                  break t;
                }
                x = Q;
                break t;
              case 3:
                Q.flags = (Q.flags & -65537) | 128;
              case 0:
                if (
                  ((Q = J.payload),
                  (z = typeof Q == "function" ? Q.call(St, x, z) : Q),
                  z == null)
                )
                  break t;
                x = R({}, x, z);
                break t;
              case 2:
                sl = !0;
            }
          }
          ((z = r.callback),
            z !== null &&
              ((t.flags |= 64),
              A && (t.flags |= 8192),
              (A = u.callbacks),
              A === null ? (u.callbacks = [z]) : A.push(z)));
        } else
          ((A = {
            lane: z,
            tag: r.tag,
            payload: r.payload,
            callback: r.callback,
            next: null,
          }),
            M === null ? ((T = M = A), (h = x)) : (M = M.next = A),
            (i |= z));
        if (((r = r.next), r === null)) {
          if (((r = u.shared.pending), r === null)) break;
          ((A = r),
            (r = A.next),
            (A.next = null),
            (u.lastBaseUpdate = A),
            (u.shared.pending = null));
        }
      } while (!0);
      (M === null && (h = x),
        (u.baseState = h),
        (u.firstBaseUpdate = T),
        (u.lastBaseUpdate = M),
        n === null && (u.shared.lanes = 0),
        (pl |= i),
        (t.lanes = i),
        (t.memoizedState = x));
    }
  }
  function yo(t, e) {
    if (typeof t != "function") throw Error(c(191, t));
    t.call(e);
  }
  function vo(t, e) {
    var l = t.callbacks;
    if (l !== null)
      for (t.callbacks = null, t = 0; t < l.length; t++) yo(l[t], e);
  }
  var Sa = g(null),
    mn = g(0);
  function go(t, e) {
    ((t = Pe), Y(mn, t), Y(Sa, e), (Pe = t | e.baseLanes));
  }
  function of() {
    (Y(mn, Pe), Y(Sa, Sa.current));
  }
  function sf() {
    ((Pe = mn.current), N(Sa), N(mn));
  }
  var oe = g(null),
    Te = null;
  function ml(t) {
    var e = t.alternate;
    (Y(Ut, Ut.current & 1),
      Y(oe, t),
      Te === null &&
        (e === null || Sa.current !== null || e.memoizedState !== null) &&
        (Te = t));
  }
  function df(t) {
    (Y(Ut, Ut.current), Y(oe, t), Te === null && (Te = t));
  }
  function po(t) {
    t.tag === 22
      ? (Y(Ut, Ut.current), Y(oe, t), Te === null && (Te = t))
      : yl();
  }
  function yl() {
    (Y(Ut, Ut.current), Y(oe, oe.current));
  }
  function se(t) {
    (N(oe), Te === t && (Te = null), N(Ut));
  }
  var Ut = g(0);
  function yn(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var l = e.memoizedState;
        if (l !== null && ((l = l.dehydrated), l === null || pc(l) || Sc(l)))
          return e;
      } else if (
        e.tag === 19 &&
        (e.memoizedProps.revealOrder === "forwards" ||
          e.memoizedProps.revealOrder === "backwards" ||
          e.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          e.memoizedProps.revealOrder === "together")
      ) {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        ((e.child.return = e), (e = e.child));
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      ((e.sibling.return = e.return), (e = e.sibling));
    }
    return null;
  }
  var we = 0,
    P = null,
    gt = null,
    Ht = null,
    vn = !1,
    ba = !1,
    Kl = !1,
    gn = 0,
    fu = 0,
    Ea = null,
    Fm = 0;
  function Dt() {
    throw Error(c(321));
  }
  function hf(t, e) {
    if (e === null) return !1;
    for (var l = 0; l < e.length && l < t.length; l++)
      if (!ce(t[l], e[l])) return !1;
    return !0;
  }
  function mf(t, e, l, a, u, n) {
    return (
      (we = n),
      (P = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (C.H = t === null || t.memoizedState === null ? es : Rf),
      (Kl = !1),
      (n = l(a, u)),
      (Kl = !1),
      ba && (n = bo(e, l, a, u)),
      So(t),
      n
    );
  }
  function So(t) {
    C.H = ou;
    var e = gt !== null && gt.next !== null;
    if (((we = 0), (Ht = gt = P = null), (vn = !1), (fu = 0), (Ea = null), e))
      throw Error(c(300));
    t === null ||
      Bt ||
      ((t = t.dependencies), t !== null && fn(t) && (Bt = !0));
  }
  function bo(t, e, l, a) {
    P = t;
    var u = 0;
    do {
      if ((ba && (Ea = null), (fu = 0), (ba = !1), 25 <= u))
        throw Error(c(301));
      if (((u += 1), (Ht = gt = null), t.updateQueue != null)) {
        var n = t.updateQueue;
        ((n.lastEffect = null),
          (n.events = null),
          (n.stores = null),
          n.memoCache != null && (n.memoCache.index = 0));
      }
      ((C.H = ls), (n = e(l, a)));
    } while (ba);
    return n;
  }
  function Im() {
    var t = C.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? cu(e) : e),
      (t = t.useState()[0]),
      (gt !== null ? gt.memoizedState : null) !== t && (P.flags |= 1024),
      e
    );
  }
  function yf() {
    var t = gn !== 0;
    return ((gn = 0), t);
  }
  function vf(t, e, l) {
    ((e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~l));
  }
  function gf(t) {
    if (vn) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        (e !== null && (e.pending = null), (t = t.next));
      }
      vn = !1;
    }
    ((we = 0), (Ht = gt = P = null), (ba = !1), (fu = gn = 0), (Ea = null));
  }
  function $t() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (Ht === null ? (P.memoizedState = Ht = t) : (Ht = Ht.next = t), Ht);
  }
  function xt() {
    if (gt === null) {
      var t = P.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = gt.next;
    var e = Ht === null ? P.memoizedState : Ht.next;
    if (e !== null) ((Ht = e), (gt = t));
    else {
      if (t === null)
        throw P.alternate === null ? Error(c(467)) : Error(c(310));
      ((gt = t),
        (t = {
          memoizedState: gt.memoizedState,
          baseState: gt.baseState,
          baseQueue: gt.baseQueue,
          queue: gt.queue,
          next: null,
        }),
        Ht === null ? (P.memoizedState = Ht = t) : (Ht = Ht.next = t));
    }
    return Ht;
  }
  function pn() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function cu(t) {
    var e = fu;
    return (
      (fu += 1),
      Ea === null && (Ea = []),
      (t = ro(Ea, t, e)),
      (e = P),
      (Ht === null ? e.memoizedState : Ht.next) === null &&
        ((e = e.alternate),
        (C.H = e === null || e.memoizedState === null ? es : Rf)),
      t
    );
  }
  function Sn(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return cu(t);
      if (t.$$typeof === $) return Zt(t);
    }
    throw Error(c(438, String(t)));
  }
  function pf(t) {
    var e = null,
      l = P.updateQueue;
    if ((l !== null && (e = l.memoCache), e == null)) {
      var a = P.alternate;
      a !== null &&
        ((a = a.updateQueue),
        a !== null &&
          ((a = a.memoCache),
          a != null &&
            (e = {
              data: a.data.map(function (u) {
                return u.slice();
              }),
              index: 0,
            })));
    }
    if (
      (e == null && (e = { data: [], index: 0 }),
      l === null && ((l = pn()), (P.updateQueue = l)),
      (l.memoCache = e),
      (l = e.data[e.index]),
      l === void 0)
    )
      for (l = e.data[e.index] = Array(t), a = 0; a < t; a++) l[a] = ae;
    return (e.index++, l);
  }
  function Ke(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function bn(t) {
    var e = xt();
    return Sf(e, gt, t);
  }
  function Sf(t, e, l) {
    var a = t.queue;
    if (a === null) throw Error(c(311));
    a.lastRenderedReducer = l;
    var u = t.baseQueue,
      n = a.pending;
    if (n !== null) {
      if (u !== null) {
        var i = u.next;
        ((u.next = n.next), (n.next = i));
      }
      ((e.baseQueue = u = n), (a.pending = null));
    }
    if (((n = t.baseState), u === null)) t.memoizedState = n;
    else {
      e = u.next;
      var r = (i = null),
        h = null,
        T = e,
        M = !1;
      do {
        var x = T.lane & -536870913;
        if (x !== T.lane ? (nt & x) === x : (we & x) === x) {
          var z = T.revertLane;
          if (z === 0)
            (h !== null &&
              (h = h.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: T.action,
                  hasEagerState: T.hasEagerState,
                  eagerState: T.eagerState,
                  next: null,
                }),
              x === ya && (M = !0));
          else if ((we & z) === z) {
            ((T = T.next), z === ya && (M = !0));
            continue;
          } else
            ((x = {
              lane: 0,
              revertLane: T.revertLane,
              gesture: null,
              action: T.action,
              hasEagerState: T.hasEagerState,
              eagerState: T.eagerState,
              next: null,
            }),
              h === null ? ((r = h = x), (i = n)) : (h = h.next = x),
              (P.lanes |= z),
              (pl |= z));
          ((x = T.action),
            Kl && l(n, x),
            (n = T.hasEagerState ? T.eagerState : l(n, x)));
        } else
          ((z = {
            lane: x,
            revertLane: T.revertLane,
            gesture: T.gesture,
            action: T.action,
            hasEagerState: T.hasEagerState,
            eagerState: T.eagerState,
            next: null,
          }),
            h === null ? ((r = h = z), (i = n)) : (h = h.next = z),
            (P.lanes |= x),
            (pl |= x));
        T = T.next;
      } while (T !== null && T !== e);
      if (
        (h === null ? (i = n) : (h.next = r),
        !ce(n, t.memoizedState) && ((Bt = !0), M && ((l = va), l !== null)))
      )
        throw l;
      ((t.memoizedState = n),
        (t.baseState = i),
        (t.baseQueue = h),
        (a.lastRenderedState = n));
    }
    return (u === null && (a.lanes = 0), [t.memoizedState, a.dispatch]);
  }
  function bf(t) {
    var e = xt(),
      l = e.queue;
    if (l === null) throw Error(c(311));
    l.lastRenderedReducer = t;
    var a = l.dispatch,
      u = l.pending,
      n = e.memoizedState;
    if (u !== null) {
      l.pending = null;
      var i = (u = u.next);
      do ((n = t(n, i.action)), (i = i.next));
      while (i !== u);
      (ce(n, e.memoizedState) || (Bt = !0),
        (e.memoizedState = n),
        e.baseQueue === null && (e.baseState = n),
        (l.lastRenderedState = n));
    }
    return [n, a];
  }
  function Eo(t, e, l) {
    var a = P,
      u = xt(),
      n = ft;
    if (n) {
      if (l === void 0) throw Error(c(407));
      l = l();
    } else l = e();
    var i = !ce((gt || u).memoizedState, l);
    if (
      (i && ((u.memoizedState = l), (Bt = !0)),
      (u = u.queue),
      zf(Ao.bind(null, a, u, t), [t]),
      u.getSnapshot !== e || i || (Ht !== null && Ht.memoizedState.tag & 1))
    ) {
      if (
        ((a.flags |= 2048),
        Ta(9, { destroy: void 0 }, zo.bind(null, a, u, l, e), null),
        Et === null)
      )
        throw Error(c(349));
      n || (we & 127) !== 0 || To(a, e, l);
    }
    return l;
  }
  function To(t, e, l) {
    ((t.flags |= 16384),
      (t = { getSnapshot: e, value: l }),
      (e = P.updateQueue),
      e === null
        ? ((e = pn()), (P.updateQueue = e), (e.stores = [t]))
        : ((l = e.stores), l === null ? (e.stores = [t]) : l.push(t)));
  }
  function zo(t, e, l, a) {
    ((e.value = l), (e.getSnapshot = a), Oo(e) && _o(t));
  }
  function Ao(t, e, l) {
    return l(function () {
      Oo(e) && _o(t);
    });
  }
  function Oo(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var l = e();
      return !ce(t, l);
    } catch {
      return !0;
    }
  }
  function _o(t) {
    var e = jl(t, 2);
    e !== null && le(e, t, 2);
  }
  function Ef(t) {
    var e = $t();
    if (typeof t == "function") {
      var l = t;
      if (((t = l()), Kl)) {
        ul(!0);
        try {
          l();
        } finally {
          ul(!1);
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ke,
        lastRenderedState: t,
      }),
      e
    );
  }
  function Mo(t, e, l, a) {
    return ((t.baseState = l), Sf(t, gt, typeof a == "function" ? a : Ke));
  }
  function Pm(t, e, l, a, u) {
    if (zn(t)) throw Error(c(485));
    if (((t = e.action), t !== null)) {
      var n = {
        payload: u,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (i) {
          n.listeners.push(i);
        },
      };
      (C.T !== null ? l(!0) : (n.isTransition = !1),
        a(n),
        (l = e.pending),
        l === null
          ? ((n.next = e.pending = n), Do(e, n))
          : ((n.next = l.next), (e.pending = l.next = n)));
    }
  }
  function Do(t, e) {
    var l = e.action,
      a = e.payload,
      u = t.state;
    if (e.isTransition) {
      var n = C.T,
        i = {};
      C.T = i;
      try {
        var r = l(u, a),
          h = C.S;
        (h !== null && h(i, r), Ro(t, e, r));
      } catch (T) {
        Tf(t, e, T);
      } finally {
        (n !== null && i.types !== null && (n.types = i.types), (C.T = n));
      }
    } else
      try {
        ((n = l(u, a)), Ro(t, e, n));
      } catch (T) {
        Tf(t, e, T);
      }
  }
  function Ro(t, e, l) {
    l !== null && typeof l == "object" && typeof l.then == "function"
      ? l.then(
          function (a) {
            Co(t, e, a);
          },
          function (a) {
            return Tf(t, e, a);
          },
        )
      : Co(t, e, l);
  }
  function Co(t, e, l) {
    ((e.status = "fulfilled"),
      (e.value = l),
      Uo(e),
      (t.state = l),
      (e = t.pending),
      e !== null &&
        ((l = e.next),
        l === e ? (t.pending = null) : ((l = l.next), (e.next = l), Do(t, l))));
  }
  function Tf(t, e, l) {
    var a = t.pending;
    if (((t.pending = null), a !== null)) {
      a = a.next;
      do ((e.status = "rejected"), (e.reason = l), Uo(e), (e = e.next));
      while (e !== a);
    }
    t.action = null;
  }
  function Uo(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function xo(t, e) {
    return e;
  }
  function No(t, e) {
    if (ft) {
      var l = Et.formState;
      if (l !== null) {
        t: {
          var a = P;
          if (ft) {
            if (zt) {
              e: {
                for (var u = zt, n = Ee; u.nodeType !== 8; ) {
                  if (!n) {
                    u = null;
                    break e;
                  }
                  if (((u = ze(u.nextSibling)), u === null)) {
                    u = null;
                    break e;
                  }
                }
                ((n = u.data), (u = n === "F!" || n === "F" ? u : null));
              }
              if (u) {
                ((zt = ze(u.nextSibling)), (a = u.data === "F!"));
                break t;
              }
            }
            rl(a);
          }
          a = !1;
        }
        a && (e = l[0]);
      }
    }
    return (
      (l = $t()),
      (l.memoizedState = l.baseState = e),
      (a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: xo,
        lastRenderedState: e,
      }),
      (l.queue = a),
      (l = Io.bind(null, P, a)),
      (a.dispatch = l),
      (a = Ef(!1)),
      (n = Df.bind(null, P, !1, a.queue)),
      (a = $t()),
      (u = { state: e, dispatch: null, action: t, pending: null }),
      (a.queue = u),
      (l = Pm.bind(null, P, u, n, l)),
      (u.dispatch = l),
      (a.memoizedState = t),
      [e, l, !1]
    );
  }
  function Ho(t) {
    var e = xt();
    return Bo(e, gt, t);
  }
  function Bo(t, e, l) {
    if (
      ((e = Sf(t, e, xo)[0]),
      (t = bn(Ke)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var a = cu(e);
      } catch (i) {
        throw i === ga ? on : i;
      }
    else a = e;
    e = xt();
    var u = e.queue,
      n = u.dispatch;
    return (
      l !== e.memoizedState &&
        ((P.flags |= 2048),
        Ta(9, { destroy: void 0 }, ty.bind(null, u, l), null)),
      [a, n, t]
    );
  }
  function ty(t, e) {
    t.action = e;
  }
  function qo(t) {
    var e = xt(),
      l = gt;
    if (l !== null) return Bo(e, l, t);
    (xt(), (e = e.memoizedState), (l = xt()));
    var a = l.queue.dispatch;
    return ((l.memoizedState = t), [e, a, !1]);
  }
  function Ta(t, e, l, a) {
    return (
      (t = { tag: t, create: l, deps: a, inst: e, next: null }),
      (e = P.updateQueue),
      e === null && ((e = pn()), (P.updateQueue = e)),
      (l = e.lastEffect),
      l === null
        ? (e.lastEffect = t.next = t)
        : ((a = l.next), (l.next = t), (t.next = a), (e.lastEffect = t)),
      t
    );
  }
  function jo() {
    return xt().memoizedState;
  }
  function En(t, e, l, a) {
    var u = $t();
    ((P.flags |= t),
      (u.memoizedState = Ta(
        1 | e,
        { destroy: void 0 },
        l,
        a === void 0 ? null : a,
      )));
  }
  function Tn(t, e, l, a) {
    var u = xt();
    a = a === void 0 ? null : a;
    var n = u.memoizedState.inst;
    gt !== null && a !== null && hf(a, gt.memoizedState.deps)
      ? (u.memoizedState = Ta(e, n, l, a))
      : ((P.flags |= t), (u.memoizedState = Ta(1 | e, n, l, a)));
  }
  function Yo(t, e) {
    En(8390656, 8, t, e);
  }
  function zf(t, e) {
    Tn(2048, 8, t, e);
  }
  function ey(t) {
    P.flags |= 4;
    var e = P.updateQueue;
    if (e === null) ((e = pn()), (P.updateQueue = e), (e.events = [t]));
    else {
      var l = e.events;
      l === null ? (e.events = [t]) : l.push(t);
    }
  }
  function Lo(t) {
    var e = xt().memoizedState;
    return (
      ey({ ref: e, nextImpl: t }),
      function () {
        if ((st & 2) !== 0) throw Error(c(440));
        return e.impl.apply(void 0, arguments);
      }
    );
  }
  function Go(t, e) {
    return Tn(4, 2, t, e);
  }
  function Xo(t, e) {
    return Tn(4, 4, t, e);
  }
  function Qo(t, e) {
    if (typeof e == "function") {
      t = t();
      var l = e(t);
      return function () {
        typeof l == "function" ? l() : e(null);
      };
    }
    if (e != null)
      return (
        (t = t()),
        (e.current = t),
        function () {
          e.current = null;
        }
      );
  }
  function Zo(t, e, l) {
    ((l = l != null ? l.concat([t]) : null), Tn(4, 4, Qo.bind(null, e, t), l));
  }
  function Af() {}
  function Vo(t, e) {
    var l = xt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    return e !== null && hf(e, a[1]) ? a[0] : ((l.memoizedState = [t, e]), t);
  }
  function wo(t, e) {
    var l = xt();
    e = e === void 0 ? null : e;
    var a = l.memoizedState;
    if (e !== null && hf(e, a[1])) return a[0];
    if (((a = t()), Kl)) {
      ul(!0);
      try {
        t();
      } finally {
        ul(!1);
      }
    }
    return ((l.memoizedState = [a, e]), a);
  }
  function Of(t, e, l) {
    return l === void 0 || ((we & 1073741824) !== 0 && (nt & 261930) === 0)
      ? (t.memoizedState = e)
      : ((t.memoizedState = l), (t = Ks()), (P.lanes |= t), (pl |= t), l);
  }
  function Ko(t, e, l, a) {
    return ce(l, e)
      ? l
      : Sa.current !== null
        ? ((t = Of(t, l, a)), ce(t, e) || (Bt = !0), t)
        : (we & 42) === 0 || ((we & 1073741824) !== 0 && (nt & 261930) === 0)
          ? ((Bt = !0), (t.memoizedState = l))
          : ((t = Ks()), (P.lanes |= t), (pl |= t), e);
  }
  function Jo(t, e, l, a, u) {
    var n = j.p;
    j.p = n !== 0 && 8 > n ? n : 8;
    var i = C.T,
      r = {};
    ((C.T = r), Df(t, !1, e, l));
    try {
      var h = u(),
        T = C.S;
      if (
        (T !== null && T(r, h),
        h !== null && typeof h == "object" && typeof h.then == "function")
      ) {
        var M = km(h, a);
        ru(t, e, M, me(t));
      } else ru(t, e, a, me(t));
    } catch (x) {
      ru(t, e, { then: function () {}, status: "rejected", reason: x }, me());
    } finally {
      ((j.p = n),
        i !== null && r.types !== null && (i.types = r.types),
        (C.T = i));
    }
  }
  function ly() {}
  function _f(t, e, l, a) {
    if (t.tag !== 5) throw Error(c(476));
    var u = $o(t).queue;
    Jo(
      t,
      u,
      e,
      W,
      l === null
        ? ly
        : function () {
            return (Wo(t), l(a));
          },
    );
  }
  function $o(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: W,
      baseState: W,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ke,
        lastRenderedState: W,
      },
      next: null,
    };
    var l = {};
    return (
      (e.next = {
        memoizedState: l,
        baseState: l,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ke,
          lastRenderedState: l,
        },
        next: null,
      }),
      (t.memoizedState = e),
      (t = t.alternate),
      t !== null && (t.memoizedState = e),
      e
    );
  }
  function Wo(t) {
    var e = $o(t);
    (e.next === null && (e = t.alternate.memoizedState),
      ru(t, e.next.queue, {}, me()));
  }
  function Mf() {
    return Zt(_u);
  }
  function ko() {
    return xt().memoizedState;
  }
  function Fo() {
    return xt().memoizedState;
  }
  function ay(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var l = me();
          t = dl(l);
          var a = hl(e, t, l);
          (a !== null && (le(a, e, l), uu(a, e, l)),
            (e = { cache: ef() }),
            (t.payload = e));
          return;
      }
      e = e.return;
    }
  }
  function uy(t, e, l) {
    var a = me();
    ((l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      zn(t)
        ? Po(e, l)
        : ((l = Vi(t, e, l, a)), l !== null && (le(l, t, a), ts(l, e, a))));
  }
  function Io(t, e, l) {
    var a = me();
    ru(t, e, l, a);
  }
  function ru(t, e, l, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (zn(t)) Po(e, u);
    else {
      var n = t.alternate;
      if (
        t.lanes === 0 &&
        (n === null || n.lanes === 0) &&
        ((n = e.lastRenderedReducer), n !== null)
      )
        try {
          var i = e.lastRenderedState,
            r = n(i, l);
          if (((u.hasEagerState = !0), (u.eagerState = r), ce(r, i)))
            return (ln(t, e, u, 0), Et === null && en(), !1);
        } catch {
        } finally {
        }
      if (((l = Vi(t, e, u, a)), l !== null))
        return (le(l, t, a), ts(l, e, a), !0);
    }
    return !1;
  }
  function Df(t, e, l, a) {
    if (
      ((a = {
        lane: 2,
        revertLane: ic(),
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      zn(t))
    ) {
      if (e) throw Error(c(479));
    } else ((e = Vi(t, l, a, 2)), e !== null && le(e, t, 2));
  }
  function zn(t) {
    var e = t.alternate;
    return t === P || (e !== null && e === P);
  }
  function Po(t, e) {
    ba = vn = !0;
    var l = t.pending;
    (l === null ? (e.next = e) : ((e.next = l.next), (l.next = e)),
      (t.pending = e));
  }
  function ts(t, e, l) {
    if ((l & 4194048) !== 0) {
      var a = e.lanes;
      ((a &= t.pendingLanes), (l |= a), (e.lanes = l), ur(t, l));
    }
  }
  var ou = {
    readContext: Zt,
    use: Sn,
    useCallback: Dt,
    useContext: Dt,
    useEffect: Dt,
    useImperativeHandle: Dt,
    useLayoutEffect: Dt,
    useInsertionEffect: Dt,
    useMemo: Dt,
    useReducer: Dt,
    useRef: Dt,
    useState: Dt,
    useDebugValue: Dt,
    useDeferredValue: Dt,
    useTransition: Dt,
    useSyncExternalStore: Dt,
    useId: Dt,
    useHostTransitionStatus: Dt,
    useFormState: Dt,
    useActionState: Dt,
    useOptimistic: Dt,
    useMemoCache: Dt,
    useCacheRefresh: Dt,
  };
  ou.useEffectEvent = Dt;
  var es = {
      readContext: Zt,
      use: Sn,
      useCallback: function (t, e) {
        return (($t().memoizedState = [t, e === void 0 ? null : e]), t);
      },
      useContext: Zt,
      useEffect: Yo,
      useImperativeHandle: function (t, e, l) {
        ((l = l != null ? l.concat([t]) : null),
          En(4194308, 4, Qo.bind(null, e, t), l));
      },
      useLayoutEffect: function (t, e) {
        return En(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        En(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var l = $t();
        e = e === void 0 ? null : e;
        var a = t();
        if (Kl) {
          ul(!0);
          try {
            t();
          } finally {
            ul(!1);
          }
        }
        return ((l.memoizedState = [a, e]), a);
      },
      useReducer: function (t, e, l) {
        var a = $t();
        if (l !== void 0) {
          var u = l(e);
          if (Kl) {
            ul(!0);
            try {
              l(e);
            } finally {
              ul(!1);
            }
          }
        } else u = e;
        return (
          (a.memoizedState = a.baseState = u),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: u,
          }),
          (a.queue = t),
          (t = t.dispatch = uy.bind(null, P, t)),
          [a.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = $t();
        return ((t = { current: t }), (e.memoizedState = t));
      },
      useState: function (t) {
        t = Ef(t);
        var e = t.queue,
          l = Io.bind(null, P, e);
        return ((e.dispatch = l), [t.memoizedState, l]);
      },
      useDebugValue: Af,
      useDeferredValue: function (t, e) {
        var l = $t();
        return Of(l, t, e);
      },
      useTransition: function () {
        var t = Ef(!1);
        return (
          (t = Jo.bind(null, P, t.queue, !0, !1)),
          ($t().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, e, l) {
        var a = P,
          u = $t();
        if (ft) {
          if (l === void 0) throw Error(c(407));
          l = l();
        } else {
          if (((l = e()), Et === null)) throw Error(c(349));
          (nt & 127) !== 0 || To(a, e, l);
        }
        u.memoizedState = l;
        var n = { value: l, getSnapshot: e };
        return (
          (u.queue = n),
          Yo(Ao.bind(null, a, n, t), [t]),
          (a.flags |= 2048),
          Ta(9, { destroy: void 0 }, zo.bind(null, a, n, l, e), null),
          l
        );
      },
      useId: function () {
        var t = $t(),
          e = Et.identifierPrefix;
        if (ft) {
          var l = Ue,
            a = Ce;
          ((l = (a & ~(1 << (32 - fe(a) - 1))).toString(32) + l),
            (e = "_" + e + "R_" + l),
            (l = gn++),
            0 < l && (e += "H" + l.toString(32)),
            (e += "_"));
        } else ((l = Fm++), (e = "_" + e + "r_" + l.toString(32) + "_"));
        return (t.memoizedState = e);
      },
      useHostTransitionStatus: Mf,
      useFormState: No,
      useActionState: No,
      useOptimistic: function (t) {
        var e = $t();
        e.memoizedState = e.baseState = t;
        var l = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (e.queue = l),
          (e = Df.bind(null, P, !0, l)),
          (l.dispatch = e),
          [t, e]
        );
      },
      useMemoCache: pf,
      useCacheRefresh: function () {
        return ($t().memoizedState = ay.bind(null, P));
      },
      useEffectEvent: function (t) {
        var e = $t(),
          l = { impl: t };
        return (
          (e.memoizedState = l),
          function () {
            if ((st & 2) !== 0) throw Error(c(440));
            return l.impl.apply(void 0, arguments);
          }
        );
      },
    },
    Rf = {
      readContext: Zt,
      use: Sn,
      useCallback: Vo,
      useContext: Zt,
      useEffect: zf,
      useImperativeHandle: Zo,
      useInsertionEffect: Go,
      useLayoutEffect: Xo,
      useMemo: wo,
      useReducer: bn,
      useRef: jo,
      useState: function () {
        return bn(Ke);
      },
      useDebugValue: Af,
      useDeferredValue: function (t, e) {
        var l = xt();
        return Ko(l, gt.memoizedState, t, e);
      },
      useTransition: function () {
        var t = bn(Ke)[0],
          e = xt().memoizedState;
        return [typeof t == "boolean" ? t : cu(t), e];
      },
      useSyncExternalStore: Eo,
      useId: ko,
      useHostTransitionStatus: Mf,
      useFormState: Ho,
      useActionState: Ho,
      useOptimistic: function (t, e) {
        var l = xt();
        return Mo(l, gt, t, e);
      },
      useMemoCache: pf,
      useCacheRefresh: Fo,
    };
  Rf.useEffectEvent = Lo;
  var ls = {
    readContext: Zt,
    use: Sn,
    useCallback: Vo,
    useContext: Zt,
    useEffect: zf,
    useImperativeHandle: Zo,
    useInsertionEffect: Go,
    useLayoutEffect: Xo,
    useMemo: wo,
    useReducer: bf,
    useRef: jo,
    useState: function () {
      return bf(Ke);
    },
    useDebugValue: Af,
    useDeferredValue: function (t, e) {
      var l = xt();
      return gt === null ? Of(l, t, e) : Ko(l, gt.memoizedState, t, e);
    },
    useTransition: function () {
      var t = bf(Ke)[0],
        e = xt().memoizedState;
      return [typeof t == "boolean" ? t : cu(t), e];
    },
    useSyncExternalStore: Eo,
    useId: ko,
    useHostTransitionStatus: Mf,
    useFormState: qo,
    useActionState: qo,
    useOptimistic: function (t, e) {
      var l = xt();
      return gt !== null
        ? Mo(l, gt, t, e)
        : ((l.baseState = t), [t, l.queue.dispatch]);
    },
    useMemoCache: pf,
    useCacheRefresh: Fo,
  };
  ls.useEffectEvent = Lo;
  function Cf(t, e, l, a) {
    ((e = t.memoizedState),
      (l = l(a, e)),
      (l = l == null ? e : R({}, e, l)),
      (t.memoizedState = l),
      t.lanes === 0 && (t.updateQueue.baseState = l));
  }
  var Uf = {
    enqueueSetState: function (t, e, l) {
      t = t._reactInternals;
      var a = me(),
        u = dl(a);
      ((u.payload = e),
        l != null && (u.callback = l),
        (e = hl(t, u, a)),
        e !== null && (le(e, t, a), uu(e, t, a)));
    },
    enqueueReplaceState: function (t, e, l) {
      t = t._reactInternals;
      var a = me(),
        u = dl(a);
      ((u.tag = 1),
        (u.payload = e),
        l != null && (u.callback = l),
        (e = hl(t, u, a)),
        e !== null && (le(e, t, a), uu(e, t, a)));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var l = me(),
        a = dl(l);
      ((a.tag = 2),
        e != null && (a.callback = e),
        (e = hl(t, a, l)),
        e !== null && (le(e, t, l), uu(e, t, l)));
    },
  };
  function as(t, e, l, a, u, n, i) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(a, n, i)
        : e.prototype && e.prototype.isPureReactComponent
          ? !ka(l, a) || !ka(u, n)
          : !0
    );
  }
  function us(t, e, l, a) {
    ((t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(l, a),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(l, a),
      e.state !== t && Uf.enqueueReplaceState(e, e.state, null));
  }
  function Jl(t, e) {
    var l = e;
    if ("ref" in e) {
      l = {};
      for (var a in e) a !== "ref" && (l[a] = e[a]);
    }
    if ((t = t.defaultProps)) {
      l === e && (l = R({}, l));
      for (var u in t) l[u] === void 0 && (l[u] = t[u]);
    }
    return l;
  }
  function ns(t) {
    tn(t);
  }
  function is(t) {
    console.error(t);
  }
  function fs(t) {
    tn(t);
  }
  function An(t, e) {
    try {
      var l = t.onUncaughtError;
      l(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function cs(t, e, l) {
    try {
      var a = t.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null,
      });
    } catch (u) {
      setTimeout(function () {
        throw u;
      });
    }
  }
  function xf(t, e, l) {
    return (
      (l = dl(l)),
      (l.tag = 3),
      (l.payload = { element: null }),
      (l.callback = function () {
        An(t, e);
      }),
      l
    );
  }
  function rs(t) {
    return ((t = dl(t)), (t.tag = 3), t);
  }
  function os(t, e, l, a) {
    var u = l.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var n = a.value;
      ((t.payload = function () {
        return u(n);
      }),
        (t.callback = function () {
          cs(e, l, a);
        }));
    }
    var i = l.stateNode;
    i !== null &&
      typeof i.componentDidCatch == "function" &&
      (t.callback = function () {
        (cs(e, l, a),
          typeof u != "function" &&
            (Sl === null ? (Sl = new Set([this])) : Sl.add(this)));
        var r = a.stack;
        this.componentDidCatch(a.value, {
          componentStack: r !== null ? r : "",
        });
      });
  }
  function ny(t, e, l, a, u) {
    if (
      ((l.flags |= 32768),
      a !== null && typeof a == "object" && typeof a.then == "function")
    ) {
      if (
        ((e = l.alternate),
        e !== null && ma(e, l, u, !0),
        (l = oe.current),
        l !== null)
      ) {
        switch (l.tag) {
          case 31:
          case 13:
            return (
              Te === null ? qn() : l.alternate === null && Rt === 0 && (Rt = 3),
              (l.flags &= -257),
              (l.flags |= 65536),
              (l.lanes = u),
              a === sn
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null ? (l.updateQueue = new Set([a])) : e.add(a),
                  ac(t, a, u)),
              !1
            );
          case 22:
            return (
              (l.flags |= 65536),
              a === sn
                ? (l.flags |= 16384)
                : ((e = l.updateQueue),
                  e === null
                    ? ((e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a]),
                      }),
                      (l.updateQueue = e))
                    : ((l = e.retryQueue),
                      l === null ? (e.retryQueue = new Set([a])) : l.add(a)),
                  ac(t, a, u)),
              !1
            );
        }
        throw Error(c(435, l.tag));
      }
      return (ac(t, a, u), qn(), !1);
    }
    if (ft)
      return (
        (e = oe.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = u),
            a !== ki && ((t = Error(c(422), { cause: a })), Pa(pe(t, l))))
          : (a !== ki && ((e = Error(c(423), { cause: a })), Pa(pe(e, l))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (u &= -u),
            (t.lanes |= u),
            (a = pe(a, l)),
            (u = xf(t.stateNode, a, u)),
            cf(t, u),
            Rt !== 4 && (Rt = 2)),
        !1
      );
    var n = Error(c(520), { cause: a });
    if (
      ((n = pe(n, l)),
      pu === null ? (pu = [n]) : pu.push(n),
      Rt !== 4 && (Rt = 2),
      e === null)
    )
      return !0;
    ((a = pe(a, l)), (l = e));
    do {
      switch (l.tag) {
        case 3:
          return (
            (l.flags |= 65536),
            (t = u & -u),
            (l.lanes |= t),
            (t = xf(l.stateNode, a, t)),
            cf(l, t),
            !1
          );
        case 1:
          if (
            ((e = l.type),
            (n = l.stateNode),
            (l.flags & 128) === 0 &&
              (typeof e.getDerivedStateFromError == "function" ||
                (n !== null &&
                  typeof n.componentDidCatch == "function" &&
                  (Sl === null || !Sl.has(n)))))
          )
            return (
              (l.flags |= 65536),
              (u &= -u),
              (l.lanes |= u),
              (u = rs(u)),
              os(u, t, l, a),
              cf(l, u),
              !1
            );
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Nf = Error(c(461)),
    Bt = !1;
  function Vt(t, e, l, a) {
    e.child = t === null ? mo(e, null, l, a) : wl(e, t.child, l, a);
  }
  function ss(t, e, l, a, u) {
    l = l.render;
    var n = e.ref;
    if ("ref" in a) {
      var i = {};
      for (var r in a) r !== "ref" && (i[r] = a[r]);
    } else i = a;
    return (
      Xl(e),
      (a = mf(t, e, l, i, n, u)),
      (r = yf()),
      t !== null && !Bt
        ? (vf(t, e, u), Je(t, e, u))
        : (ft && r && $i(e), (e.flags |= 1), Vt(t, e, a, u), e.child)
    );
  }
  function ds(t, e, l, a, u) {
    if (t === null) {
      var n = l.type;
      return typeof n == "function" &&
        !wi(n) &&
        n.defaultProps === void 0 &&
        l.compare === null
        ? ((e.tag = 15), (e.type = n), hs(t, e, n, a, u))
        : ((t = un(l.type, null, a, e, e.mode, u)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((n = t.child), !Xf(t, u))) {
      var i = n.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : ka), l(i, a) && t.ref === e.ref)
      )
        return Je(t, e, u);
    }
    return (
      (e.flags |= 1),
      (t = Xe(n, a)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function hs(t, e, l, a, u) {
    if (t !== null) {
      var n = t.memoizedProps;
      if (ka(n, a) && t.ref === e.ref)
        if (((Bt = !1), (e.pendingProps = a = n), Xf(t, u)))
          (t.flags & 131072) !== 0 && (Bt = !0);
        else return ((e.lanes = t.lanes), Je(t, e, u));
    }
    return Hf(t, e, l, a, u);
  }
  function ms(t, e, l, a) {
    var u = a.children,
      n = t !== null ? t.memoizedState : null;
    if (
      (t === null &&
        e.stateNode === null &&
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      a.mode === "hidden")
    ) {
      if ((e.flags & 128) !== 0) {
        if (((n = n !== null ? n.baseLanes | l : l), t !== null)) {
          for (a = e.child = t.child, u = 0; a !== null; )
            ((u = u | a.lanes | a.childLanes), (a = a.sibling));
          a = u & ~n;
        } else ((a = 0), (e.child = null));
        return ys(t, e, n, l, a);
      }
      if ((l & 536870912) !== 0)
        ((e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && rn(e, n !== null ? n.cachePool : null),
          n !== null ? go(e, n) : of(),
          po(e));
      else
        return (
          (a = e.lanes = 536870912),
          ys(t, e, n !== null ? n.baseLanes | l : l, l, a)
        );
    } else
      n !== null
        ? (rn(e, n.cachePool), go(e, n), yl(), (e.memoizedState = null))
        : (t !== null && rn(e, null), of(), yl());
    return (Vt(t, e, u, l), e.child);
  }
  function su(t, e) {
    return (
      (t !== null && t.tag === 22) ||
        e.stateNode !== null ||
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      e.sibling
    );
  }
  function ys(t, e, l, a, u) {
    var n = af();
    return (
      (n = n === null ? null : { parent: Nt._currentValue, pool: n }),
      (e.memoizedState = { baseLanes: l, cachePool: n }),
      t !== null && rn(e, null),
      of(),
      po(e),
      t !== null && ma(t, e, a, !0),
      (e.childLanes = u),
      null
    );
  }
  function On(t, e) {
    return (
      (e = Mn({ mode: e.mode, children: e.children }, t.mode)),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function vs(t, e, l) {
    return (
      wl(e, t.child, null, l),
      (t = On(e, e.pendingProps)),
      (t.flags |= 2),
      se(e),
      (e.memoizedState = null),
      t
    );
  }
  function iy(t, e, l) {
    var a = e.pendingProps,
      u = (e.flags & 128) !== 0;
    if (((e.flags &= -129), t === null)) {
      if (ft) {
        if (a.mode === "hidden")
          return ((t = On(e, a)), (e.lanes = 536870912), su(null, t));
        if (
          (df(e),
          (t = zt)
            ? ((t = Dd(t, Ee)),
              (t = t !== null && t.data === "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: fl !== null ? { id: Ce, overflow: Ue } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = Ir(t)),
                (l.return = e),
                (e.child = l),
                (Qt = e),
                (zt = null)))
            : (t = null),
          t === null)
        )
          throw rl(e);
        return ((e.lanes = 536870912), null);
      }
      return On(e, a);
    }
    var n = t.memoizedState;
    if (n !== null) {
      var i = n.dehydrated;
      if ((df(e), u))
        if (e.flags & 256) ((e.flags &= -257), (e = vs(t, e, l)));
        else if (e.memoizedState !== null)
          ((e.child = t.child), (e.flags |= 128), (e = null));
        else throw Error(c(558));
      else if (
        (Bt || ma(t, e, l, !1), (u = (l & t.childLanes) !== 0), Bt || u)
      ) {
        if (
          ((a = Et),
          a !== null && ((i = nr(a, l)), i !== 0 && i !== n.retryLane))
        )
          throw ((n.retryLane = i), jl(t, i), le(a, t, i), Nf);
        (qn(), (e = vs(t, e, l)));
      } else
        ((t = n.treeContext),
          (zt = ze(i.nextSibling)),
          (Qt = e),
          (ft = !0),
          (cl = null),
          (Ee = !1),
          t !== null && eo(e, t),
          (e = On(e, a)),
          (e.flags |= 4096));
      return e;
    }
    return (
      (t = Xe(t.child, { mode: a.mode, children: a.children })),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function _n(t, e) {
    var l = e.ref;
    if (l === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object") throw Error(c(284));
      (t === null || t.ref !== l) && (e.flags |= 4194816);
    }
  }
  function Hf(t, e, l, a, u) {
    return (
      Xl(e),
      (l = mf(t, e, l, a, void 0, u)),
      (a = yf()),
      t !== null && !Bt
        ? (vf(t, e, u), Je(t, e, u))
        : (ft && a && $i(e), (e.flags |= 1), Vt(t, e, l, u), e.child)
    );
  }
  function gs(t, e, l, a, u, n) {
    return (
      Xl(e),
      (e.updateQueue = null),
      (l = bo(e, a, l, u)),
      So(t),
      (a = yf()),
      t !== null && !Bt
        ? (vf(t, e, n), Je(t, e, n))
        : (ft && a && $i(e), (e.flags |= 1), Vt(t, e, l, n), e.child)
    );
  }
  function ps(t, e, l, a, u) {
    if ((Xl(e), e.stateNode === null)) {
      var n = oa,
        i = l.contextType;
      (typeof i == "object" && i !== null && (n = Zt(i)),
        (n = new l(a, n)),
        (e.memoizedState =
          n.state !== null && n.state !== void 0 ? n.state : null),
        (n.updater = Uf),
        (e.stateNode = n),
        (n._reactInternals = e),
        (n = e.stateNode),
        (n.props = a),
        (n.state = e.memoizedState),
        (n.refs = {}),
        nf(e),
        (i = l.contextType),
        (n.context = typeof i == "object" && i !== null ? Zt(i) : oa),
        (n.state = e.memoizedState),
        (i = l.getDerivedStateFromProps),
        typeof i == "function" && (Cf(e, l, i, a), (n.state = e.memoizedState)),
        typeof l.getDerivedStateFromProps == "function" ||
          typeof n.getSnapshotBeforeUpdate == "function" ||
          (typeof n.UNSAFE_componentWillMount != "function" &&
            typeof n.componentWillMount != "function") ||
          ((i = n.state),
          typeof n.componentWillMount == "function" && n.componentWillMount(),
          typeof n.UNSAFE_componentWillMount == "function" &&
            n.UNSAFE_componentWillMount(),
          i !== n.state && Uf.enqueueReplaceState(n, n.state, null),
          iu(e, a, n, u),
          nu(),
          (n.state = e.memoizedState)),
        typeof n.componentDidMount == "function" && (e.flags |= 4194308),
        (a = !0));
    } else if (t === null) {
      n = e.stateNode;
      var r = e.memoizedProps,
        h = Jl(l, r);
      n.props = h;
      var T = n.context,
        M = l.contextType;
      ((i = oa), typeof M == "object" && M !== null && (i = Zt(M)));
      var x = l.getDerivedStateFromProps;
      ((M =
        typeof x == "function" ||
        typeof n.getSnapshotBeforeUpdate == "function"),
        (r = e.pendingProps !== r),
        M ||
          (typeof n.UNSAFE_componentWillReceiveProps != "function" &&
            typeof n.componentWillReceiveProps != "function") ||
          ((r || T !== i) && us(e, n, a, i)),
        (sl = !1));
      var z = e.memoizedState;
      ((n.state = z),
        iu(e, a, n, u),
        nu(),
        (T = e.memoizedState),
        r || z !== T || sl
          ? (typeof x == "function" && (Cf(e, l, x, a), (T = e.memoizedState)),
            (h = sl || as(e, l, h, a, z, T, i))
              ? (M ||
                  (typeof n.UNSAFE_componentWillMount != "function" &&
                    typeof n.componentWillMount != "function") ||
                  (typeof n.componentWillMount == "function" &&
                    n.componentWillMount(),
                  typeof n.UNSAFE_componentWillMount == "function" &&
                    n.UNSAFE_componentWillMount()),
                typeof n.componentDidMount == "function" &&
                  (e.flags |= 4194308))
              : (typeof n.componentDidMount == "function" &&
                  (e.flags |= 4194308),
                (e.memoizedProps = a),
                (e.memoizedState = T)),
            (n.props = a),
            (n.state = T),
            (n.context = i),
            (a = h))
          : (typeof n.componentDidMount == "function" && (e.flags |= 4194308),
            (a = !1)));
    } else {
      ((n = e.stateNode),
        ff(t, e),
        (i = e.memoizedProps),
        (M = Jl(l, i)),
        (n.props = M),
        (x = e.pendingProps),
        (z = n.context),
        (T = l.contextType),
        (h = oa),
        typeof T == "object" && T !== null && (h = Zt(T)),
        (r = l.getDerivedStateFromProps),
        (T =
          typeof r == "function" ||
          typeof n.getSnapshotBeforeUpdate == "function") ||
          (typeof n.UNSAFE_componentWillReceiveProps != "function" &&
            typeof n.componentWillReceiveProps != "function") ||
          ((i !== x || z !== h) && us(e, n, a, h)),
        (sl = !1),
        (z = e.memoizedState),
        (n.state = z),
        iu(e, a, n, u),
        nu());
      var A = e.memoizedState;
      i !== x ||
      z !== A ||
      sl ||
      (t !== null && t.dependencies !== null && fn(t.dependencies))
        ? (typeof r == "function" && (Cf(e, l, r, a), (A = e.memoizedState)),
          (M =
            sl ||
            as(e, l, M, a, z, A, h) ||
            (t !== null && t.dependencies !== null && fn(t.dependencies)))
            ? (T ||
                (typeof n.UNSAFE_componentWillUpdate != "function" &&
                  typeof n.componentWillUpdate != "function") ||
                (typeof n.componentWillUpdate == "function" &&
                  n.componentWillUpdate(a, A, h),
                typeof n.UNSAFE_componentWillUpdate == "function" &&
                  n.UNSAFE_componentWillUpdate(a, A, h)),
              typeof n.componentDidUpdate == "function" && (e.flags |= 4),
              typeof n.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof n.componentDidUpdate != "function" ||
                (i === t.memoizedProps && z === t.memoizedState) ||
                (e.flags |= 4),
              typeof n.getSnapshotBeforeUpdate != "function" ||
                (i === t.memoizedProps && z === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = a),
              (e.memoizedState = A)),
          (n.props = a),
          (n.state = A),
          (n.context = h),
          (a = M))
        : (typeof n.componentDidUpdate != "function" ||
            (i === t.memoizedProps && z === t.memoizedState) ||
            (e.flags |= 4),
          typeof n.getSnapshotBeforeUpdate != "function" ||
            (i === t.memoizedProps && z === t.memoizedState) ||
            (e.flags |= 1024),
          (a = !1));
    }
    return (
      (n = a),
      _n(t, e),
      (a = (e.flags & 128) !== 0),
      n || a
        ? ((n = e.stateNode),
          (l =
            a && typeof l.getDerivedStateFromError != "function"
              ? null
              : n.render()),
          (e.flags |= 1),
          t !== null && a
            ? ((e.child = wl(e, t.child, null, u)),
              (e.child = wl(e, null, l, u)))
            : Vt(t, e, l, u),
          (e.memoizedState = n.state),
          (t = e.child))
        : (t = Je(t, e, u)),
      t
    );
  }
  function Ss(t, e, l, a) {
    return (Ll(), (e.flags |= 256), Vt(t, e, l, a), e.child);
  }
  var Bf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function qf(t) {
    return { baseLanes: t, cachePool: fo() };
  }
  function jf(t, e, l) {
    return ((t = t !== null ? t.childLanes & ~l : 0), e && (t |= he), t);
  }
  function bs(t, e, l) {
    var a = e.pendingProps,
      u = !1,
      n = (e.flags & 128) !== 0,
      i;
    if (
      ((i = n) ||
        (i =
          t !== null && t.memoizedState === null ? !1 : (Ut.current & 2) !== 0),
      i && ((u = !0), (e.flags &= -129)),
      (i = (e.flags & 32) !== 0),
      (e.flags &= -33),
      t === null)
    ) {
      if (ft) {
        if (
          (u ? ml(e) : yl(),
          (t = zt)
            ? ((t = Dd(t, Ee)),
              (t = t !== null && t.data !== "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: fl !== null ? { id: Ce, overflow: Ue } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (l = Ir(t)),
                (l.return = e),
                (e.child = l),
                (Qt = e),
                (zt = null)))
            : (t = null),
          t === null)
        )
          throw rl(e);
        return (Sc(t) ? (e.lanes = 32) : (e.lanes = 536870912), null);
      }
      var r = a.children;
      return (
        (a = a.fallback),
        u
          ? (yl(),
            (u = e.mode),
            (r = Mn({ mode: "hidden", children: r }, u)),
            (a = Yl(a, u, l, null)),
            (r.return = e),
            (a.return = e),
            (r.sibling = a),
            (e.child = r),
            (a = e.child),
            (a.memoizedState = qf(l)),
            (a.childLanes = jf(t, i, l)),
            (e.memoizedState = Bf),
            su(null, a))
          : (ml(e), Yf(e, r))
      );
    }
    var h = t.memoizedState;
    if (h !== null && ((r = h.dehydrated), r !== null)) {
      if (n)
        e.flags & 256
          ? (ml(e), (e.flags &= -257), (e = Lf(t, e, l)))
          : e.memoizedState !== null
            ? (yl(), (e.child = t.child), (e.flags |= 128), (e = null))
            : (yl(),
              (r = a.fallback),
              (u = e.mode),
              (a = Mn({ mode: "visible", children: a.children }, u)),
              (r = Yl(r, u, l, null)),
              (r.flags |= 2),
              (a.return = e),
              (r.return = e),
              (a.sibling = r),
              (e.child = a),
              wl(e, t.child, null, l),
              (a = e.child),
              (a.memoizedState = qf(l)),
              (a.childLanes = jf(t, i, l)),
              (e.memoizedState = Bf),
              (e = su(null, a)));
      else if ((ml(e), Sc(r))) {
        if (((i = r.nextSibling && r.nextSibling.dataset), i)) var T = i.dgst;
        ((i = T),
          (a = Error(c(419))),
          (a.stack = ""),
          (a.digest = i),
          Pa({ value: a, source: null, stack: null }),
          (e = Lf(t, e, l)));
      } else if (
        (Bt || ma(t, e, l, !1), (i = (l & t.childLanes) !== 0), Bt || i)
      ) {
        if (
          ((i = Et),
          i !== null && ((a = nr(i, l)), a !== 0 && a !== h.retryLane))
        )
          throw ((h.retryLane = a), jl(t, a), le(i, t, a), Nf);
        (pc(r) || qn(), (e = Lf(t, e, l)));
      } else
        pc(r)
          ? ((e.flags |= 192), (e.child = t.child), (e = null))
          : ((t = h.treeContext),
            (zt = ze(r.nextSibling)),
            (Qt = e),
            (ft = !0),
            (cl = null),
            (Ee = !1),
            t !== null && eo(e, t),
            (e = Yf(e, a.children)),
            (e.flags |= 4096));
      return e;
    }
    return u
      ? (yl(),
        (r = a.fallback),
        (u = e.mode),
        (h = t.child),
        (T = h.sibling),
        (a = Xe(h, { mode: "hidden", children: a.children })),
        (a.subtreeFlags = h.subtreeFlags & 65011712),
        T !== null ? (r = Xe(T, r)) : ((r = Yl(r, u, l, null)), (r.flags |= 2)),
        (r.return = e),
        (a.return = e),
        (a.sibling = r),
        (e.child = a),
        su(null, a),
        (a = e.child),
        (r = t.child.memoizedState),
        r === null
          ? (r = qf(l))
          : ((u = r.cachePool),
            u !== null
              ? ((h = Nt._currentValue),
                (u = u.parent !== h ? { parent: h, pool: h } : u))
              : (u = fo()),
            (r = { baseLanes: r.baseLanes | l, cachePool: u })),
        (a.memoizedState = r),
        (a.childLanes = jf(t, i, l)),
        (e.memoizedState = Bf),
        su(t.child, a))
      : (ml(e),
        (l = t.child),
        (t = l.sibling),
        (l = Xe(l, { mode: "visible", children: a.children })),
        (l.return = e),
        (l.sibling = null),
        t !== null &&
          ((i = e.deletions),
          i === null ? ((e.deletions = [t]), (e.flags |= 16)) : i.push(t)),
        (e.child = l),
        (e.memoizedState = null),
        l);
  }
  function Yf(t, e) {
    return (
      (e = Mn({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function Mn(t, e) {
    return ((t = re(22, t, null, e)), (t.lanes = 0), t);
  }
  function Lf(t, e, l) {
    return (
      wl(e, t.child, null, l),
      (t = Yf(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function Es(t, e, l) {
    t.lanes |= e;
    var a = t.alternate;
    (a !== null && (a.lanes |= e), Pi(t.return, e, l));
  }
  function Gf(t, e, l, a, u, n) {
    var i = t.memoizedState;
    i === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: l,
          tailMode: u,
          treeForkCount: n,
        })
      : ((i.isBackwards = e),
        (i.rendering = null),
        (i.renderingStartTime = 0),
        (i.last = a),
        (i.tail = l),
        (i.tailMode = u),
        (i.treeForkCount = n));
  }
  function Ts(t, e, l) {
    var a = e.pendingProps,
      u = a.revealOrder,
      n = a.tail;
    a = a.children;
    var i = Ut.current,
      r = (i & 2) !== 0;
    if (
      (r ? ((i = (i & 1) | 2), (e.flags |= 128)) : (i &= 1),
      Y(Ut, i),
      Vt(t, e, a, l),
      (a = ft ? Ia : 0),
      !r && t !== null && (t.flags & 128) !== 0)
    )
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13) t.memoizedState !== null && Es(t, l, e);
        else if (t.tag === 19) Es(t, l, e);
        else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) break t;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    switch (u) {
      case "forwards":
        for (l = e.child, u = null; l !== null; )
          ((t = l.alternate),
            t !== null && yn(t) === null && (u = l),
            (l = l.sibling));
        ((l = u),
          l === null
            ? ((u = e.child), (e.child = null))
            : ((u = l.sibling), (l.sibling = null)),
          Gf(e, !1, u, l, n, a));
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (l = null, u = e.child, e.child = null; u !== null; ) {
          if (((t = u.alternate), t !== null && yn(t) === null)) {
            e.child = u;
            break;
          }
          ((t = u.sibling), (u.sibling = l), (l = u), (u = t));
        }
        Gf(e, !0, l, null, n, a);
        break;
      case "together":
        Gf(e, !1, null, null, void 0, a);
        break;
      default:
        e.memoizedState = null;
    }
    return e.child;
  }
  function Je(t, e, l) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      (pl |= e.lanes),
      (l & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((ma(t, e, l, !1), (l & e.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(c(153));
    if (e.child !== null) {
      for (
        t = e.child, l = Xe(t, t.pendingProps), e.child = l, l.return = e;
        t.sibling !== null;
      )
        ((t = t.sibling),
          (l = l.sibling = Xe(t, t.pendingProps)),
          (l.return = e));
      l.sibling = null;
    }
    return e.child;
  }
  function Xf(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && fn(t)));
  }
  function fy(t, e, l) {
    switch (e.tag) {
      case 3:
        (Jt(e, e.stateNode.containerInfo),
          ol(e, Nt, t.memoizedState.cache),
          Ll());
        break;
      case 27:
      case 5:
        ja(e);
        break;
      case 4:
        Jt(e, e.stateNode.containerInfo);
        break;
      case 10:
        ol(e, e.type, e.memoizedProps.value);
        break;
      case 31:
        if (e.memoizedState !== null) return ((e.flags |= 128), df(e), null);
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null)
          return a.dehydrated !== null
            ? (ml(e), (e.flags |= 128), null)
            : (l & e.child.childLanes) !== 0
              ? bs(t, e, l)
              : (ml(e), (t = Je(t, e, l)), t !== null ? t.sibling : null);
        ml(e);
        break;
      case 19:
        var u = (t.flags & 128) !== 0;
        if (
          ((a = (l & e.childLanes) !== 0),
          a || (ma(t, e, l, !1), (a = (l & e.childLanes) !== 0)),
          u)
        ) {
          if (a) return Ts(t, e, l);
          e.flags |= 128;
        }
        if (
          ((u = e.memoizedState),
          u !== null &&
            ((u.rendering = null), (u.tail = null), (u.lastEffect = null)),
          Y(Ut, Ut.current),
          a)
        )
          break;
        return null;
      case 22:
        return ((e.lanes = 0), ms(t, e, l, e.pendingProps));
      case 24:
        ol(e, Nt, t.memoizedState.cache);
    }
    return Je(t, e, l);
  }
  function zs(t, e, l) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) Bt = !0;
      else {
        if (!Xf(t, l) && (e.flags & 128) === 0) return ((Bt = !1), fy(t, e, l));
        Bt = (t.flags & 131072) !== 0;
      }
    else ((Bt = !1), ft && (e.flags & 1048576) !== 0 && to(e, Ia, e.index));
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (((t = Zl(e.elementType)), (e.type = t), typeof t == "function"))
            wi(t)
              ? ((a = Jl(t, a)), (e.tag = 1), (e = ps(null, e, t, a, l)))
              : ((e.tag = 0), (e = Hf(null, e, t, a, l)));
          else {
            if (t != null) {
              var u = t.$$typeof;
              if (u === dt) {
                ((e.tag = 11), (e = ss(null, e, t, a, l)));
                break t;
              } else if (u === k) {
                ((e.tag = 14), (e = ds(null, e, t, a, l)));
                break t;
              }
            }
            throw ((e = je(t) || t), Error(c(306, e, "")));
          }
        }
        return e;
      case 0:
        return Hf(t, e, e.type, e.pendingProps, l);
      case 1:
        return ((a = e.type), (u = Jl(a, e.pendingProps)), ps(t, e, a, u, l));
      case 3:
        t: {
          if ((Jt(e, e.stateNode.containerInfo), t === null))
            throw Error(c(387));
          a = e.pendingProps;
          var n = e.memoizedState;
          ((u = n.element), ff(t, e), iu(e, a, null, l));
          var i = e.memoizedState;
          if (
            ((a = i.cache),
            ol(e, Nt, a),
            a !== n.cache && tf(e, [Nt], l, !0),
            nu(),
            (a = i.element),
            n.isDehydrated)
          )
            if (
              ((n = { element: a, isDehydrated: !1, cache: i.cache }),
              (e.updateQueue.baseState = n),
              (e.memoizedState = n),
              e.flags & 256)
            ) {
              e = Ss(t, e, a, l);
              break t;
            } else if (a !== u) {
              ((u = pe(Error(c(424)), e)), Pa(u), (e = Ss(t, e, a, l)));
              break t;
            } else {
              switch (((t = e.stateNode.containerInfo), t.nodeType)) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (
                zt = ze(t.firstChild),
                  Qt = e,
                  ft = !0,
                  cl = null,
                  Ee = !0,
                  l = mo(e, null, a, l),
                  e.child = l;
                l;
              )
                ((l.flags = (l.flags & -3) | 4096), (l = l.sibling));
            }
          else {
            if ((Ll(), a === u)) {
              e = Je(t, e, l);
              break t;
            }
            Vt(t, e, a, l);
          }
          e = e.child;
        }
        return e;
      case 26:
        return (
          _n(t, e),
          t === null
            ? (l = Hd(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = l)
              : ft ||
                ((l = e.type),
                (t = e.pendingProps),
                (a = Zn(lt.current).createElement(l)),
                (a[Xt] = e),
                (a[kt] = t),
                wt(a, l, t),
                Lt(a),
                (e.stateNode = a))
            : (e.memoizedState = Hd(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState,
              )),
          null
        );
      case 27:
        return (
          ja(e),
          t === null &&
            ft &&
            ((a = e.stateNode = Ud(e.type, e.pendingProps, lt.current)),
            (Qt = e),
            (Ee = !0),
            (u = zt),
            zl(e.type) ? ((bc = u), (zt = ze(a.firstChild))) : (zt = u)),
          Vt(t, e, e.pendingProps.children, l),
          _n(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
            ft &&
            ((u = a = zt) &&
              ((a = jy(a, e.type, e.pendingProps, Ee)),
              a !== null
                ? ((e.stateNode = a),
                  (Qt = e),
                  (zt = ze(a.firstChild)),
                  (Ee = !1),
                  (u = !0))
                : (u = !1)),
            u || rl(e)),
          ja(e),
          (u = e.type),
          (n = e.pendingProps),
          (i = t !== null ? t.memoizedProps : null),
          (a = n.children),
          yc(u, n) ? (a = null) : i !== null && yc(u, i) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((u = mf(t, e, Im, null, null, l)), (_u._currentValue = u)),
          _n(t, e),
          Vt(t, e, a, l),
          e.child
        );
      case 6:
        return (
          t === null &&
            ft &&
            ((t = l = zt) &&
              ((l = Yy(l, e.pendingProps, Ee)),
              l !== null
                ? ((e.stateNode = l), (Qt = e), (zt = null), (t = !0))
                : (t = !1)),
            t || rl(e)),
          null
        );
      case 13:
        return bs(t, e, l);
      case 4:
        return (
          Jt(e, e.stateNode.containerInfo),
          (a = e.pendingProps),
          t === null ? (e.child = wl(e, null, a, l)) : Vt(t, e, a, l),
          e.child
        );
      case 11:
        return ss(t, e, e.type, e.pendingProps, l);
      case 7:
        return (Vt(t, e, e.pendingProps, l), e.child);
      case 8:
        return (Vt(t, e, e.pendingProps.children, l), e.child);
      case 12:
        return (Vt(t, e, e.pendingProps.children, l), e.child);
      case 10:
        return (
          (a = e.pendingProps),
          ol(e, e.type, a.value),
          Vt(t, e, a.children, l),
          e.child
        );
      case 9:
        return (
          (u = e.type._context),
          (a = e.pendingProps.children),
          Xl(e),
          (u = Zt(u)),
          (a = a(u)),
          (e.flags |= 1),
          Vt(t, e, a, l),
          e.child
        );
      case 14:
        return ds(t, e, e.type, e.pendingProps, l);
      case 15:
        return hs(t, e, e.type, e.pendingProps, l);
      case 19:
        return Ts(t, e, l);
      case 31:
        return iy(t, e, l);
      case 22:
        return ms(t, e, l, e.pendingProps);
      case 24:
        return (
          Xl(e),
          (a = Zt(Nt)),
          t === null
            ? ((u = af()),
              u === null &&
                ((u = Et),
                (n = ef()),
                (u.pooledCache = n),
                n.refCount++,
                n !== null && (u.pooledCacheLanes |= l),
                (u = n)),
              (e.memoizedState = { parent: a, cache: u }),
              nf(e),
              ol(e, Nt, u))
            : ((t.lanes & l) !== 0 && (ff(t, e), iu(e, null, null, l), nu()),
              (u = t.memoizedState),
              (n = e.memoizedState),
              u.parent !== a
                ? ((u = { parent: a, cache: a }),
                  (e.memoizedState = u),
                  e.lanes === 0 &&
                    (e.memoizedState = e.updateQueue.baseState = u),
                  ol(e, Nt, a))
                : ((a = n.cache),
                  ol(e, Nt, a),
                  a !== u.cache && tf(e, [Nt], l, !0))),
          Vt(t, e, e.pendingProps.children, l),
          e.child
        );
      case 29:
        throw e.pendingProps;
    }
    throw Error(c(156, e.tag));
  }
  function $e(t) {
    t.flags |= 4;
  }
  function Qf(t, e, l, a, u) {
    if (((e = (t.mode & 32) !== 0) && (e = !1), e)) {
      if (((t.flags |= 16777216), (u & 335544128) === u))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (ks()) t.flags |= 8192;
        else throw ((Vl = sn), uf);
    } else t.flags &= -16777217;
  }
  function As(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !Ld(e)))
      if (ks()) t.flags |= 8192;
      else throw ((Vl = sn), uf);
  }
  function Dn(t, e) {
    (e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? lr() : 536870912), (t.lanes |= e), (_a |= e)));
  }
  function du(t, e) {
    if (!ft)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var l = null; e !== null; )
            (e.alternate !== null && (l = e), (e = e.sibling));
          l === null ? (t.tail = null) : (l.sibling = null);
          break;
        case "collapsed":
          l = t.tail;
          for (var a = null; l !== null; )
            (l.alternate !== null && (a = l), (l = l.sibling));
          a === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (a.sibling = null);
      }
  }
  function At(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      l = 0,
      a = 0;
    if (e)
      for (var u = t.child; u !== null; )
        ((l |= u.lanes | u.childLanes),
          (a |= u.subtreeFlags & 65011712),
          (a |= u.flags & 65011712),
          (u.return = t),
          (u = u.sibling));
    else
      for (u = t.child; u !== null; )
        ((l |= u.lanes | u.childLanes),
          (a |= u.subtreeFlags),
          (a |= u.flags),
          (u.return = t),
          (u = u.sibling));
    return ((t.subtreeFlags |= a), (t.childLanes = l), e);
  }
  function cy(t, e, l) {
    var a = e.pendingProps;
    switch ((Wi(e), e.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (At(e), null);
      case 1:
        return (At(e), null);
      case 3:
        return (
          (l = e.stateNode),
          (a = null),
          t !== null && (a = t.memoizedState.cache),
          e.memoizedState.cache !== a && (e.flags |= 2048),
          Ve(Nt),
          Ct(),
          l.pendingContext &&
            ((l.context = l.pendingContext), (l.pendingContext = null)),
          (t === null || t.child === null) &&
            (ha(e)
              ? $e(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), Fi())),
          At(e),
          null
        );
      case 26:
        var u = e.type,
          n = e.memoizedState;
        return (
          t === null
            ? ($e(e),
              n !== null ? (At(e), As(e, n)) : (At(e), Qf(e, u, null, a, l)))
            : n
              ? n !== t.memoizedState
                ? ($e(e), At(e), As(e, n))
                : (At(e), (e.flags &= -16777217))
              : ((t = t.memoizedProps),
                t !== a && $e(e),
                At(e),
                Qf(e, u, t, a, l)),
          null
        );
      case 27:
        if (
          (Yu(e),
          (l = lt.current),
          (u = e.type),
          t !== null && e.stateNode != null)
        )
          t.memoizedProps !== a && $e(e);
        else {
          if (!a) {
            if (e.stateNode === null) throw Error(c(166));
            return (At(e), null);
          }
          ((t = Z.current),
            ha(e) ? lo(e) : ((t = Ud(u, a, l)), (e.stateNode = t), $e(e)));
        }
        return (At(e), null);
      case 5:
        if ((Yu(e), (u = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== a && $e(e);
        else {
          if (!a) {
            if (e.stateNode === null) throw Error(c(166));
            return (At(e), null);
          }
          if (((n = Z.current), ha(e))) lo(e);
          else {
            var i = Zn(lt.current);
            switch (n) {
              case 1:
                n = i.createElementNS("http://www.w3.org/2000/svg", u);
                break;
              case 2:
                n = i.createElementNS("http://www.w3.org/1998/Math/MathML", u);
                break;
              default:
                switch (u) {
                  case "svg":
                    n = i.createElementNS("http://www.w3.org/2000/svg", u);
                    break;
                  case "math":
                    n = i.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u,
                    );
                    break;
                  case "script":
                    ((n = i.createElement("div")),
                      (n.innerHTML = "<script><\/script>"),
                      (n = n.removeChild(n.firstChild)));
                    break;
                  case "select":
                    ((n =
                      typeof a.is == "string"
                        ? i.createElement("select", { is: a.is })
                        : i.createElement("select")),
                      a.multiple
                        ? (n.multiple = !0)
                        : a.size && (n.size = a.size));
                    break;
                  default:
                    n =
                      typeof a.is == "string"
                        ? i.createElement(u, { is: a.is })
                        : i.createElement(u);
                }
            }
            ((n[Xt] = e), (n[kt] = a));
            t: for (i = e.child; i !== null; ) {
              if (i.tag === 5 || i.tag === 6) n.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                ((i.child.return = i), (i = i.child));
                continue;
              }
              if (i === e) break t;
              for (; i.sibling === null; ) {
                if (i.return === null || i.return === e) break t;
                i = i.return;
              }
              ((i.sibling.return = i.return), (i = i.sibling));
            }
            e.stateNode = n;
            t: switch ((wt(n, u, a), u)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && $e(e);
          }
        }
        return (
          At(e),
          Qf(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, l),
          null
        );
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== a && $e(e);
        else {
          if (typeof a != "string" && e.stateNode === null) throw Error(c(166));
          if (((t = lt.current), ha(e))) {
            if (
              ((t = e.stateNode),
              (l = e.memoizedProps),
              (a = null),
              (u = Qt),
              u !== null)
            )
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            ((t[Xt] = e),
              (t = !!(
                t.nodeValue === l ||
                (a !== null && a.suppressHydrationWarning === !0) ||
                bd(t.nodeValue, l)
              )),
              t || rl(e, !0));
          } else
            ((t = Zn(t).createTextNode(a)), (t[Xt] = e), (e.stateNode = t));
        }
        return (At(e), null);
      case 31:
        if (((l = e.memoizedState), t === null || t.memoizedState !== null)) {
          if (((a = ha(e)), l !== null)) {
            if (t === null) {
              if (!a) throw Error(c(318));
              if (
                ((t = e.memoizedState),
                (t = t !== null ? t.dehydrated : null),
                !t)
              )
                throw Error(c(557));
              t[Xt] = e;
            } else
              (Ll(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (At(e), (t = !1));
          } else
            ((l = Fi()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = l),
              (t = !0));
          if (!t) return e.flags & 256 ? (se(e), e) : (se(e), null);
          if ((e.flags & 128) !== 0) throw Error(c(558));
        }
        return (At(e), null);
      case 13:
        if (
          ((a = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((u = ha(e)), a !== null && a.dehydrated !== null)) {
            if (t === null) {
              if (!u) throw Error(c(318));
              if (
                ((u = e.memoizedState),
                (u = u !== null ? u.dehydrated : null),
                !u)
              )
                throw Error(c(317));
              u[Xt] = e;
            } else
              (Ll(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4));
            (At(e), (u = !1));
          } else
            ((u = Fi()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = u),
              (u = !0));
          if (!u) return e.flags & 256 ? (se(e), e) : (se(e), null);
        }
        return (
          se(e),
          (e.flags & 128) !== 0
            ? ((e.lanes = l), e)
            : ((l = a !== null),
              (t = t !== null && t.memoizedState !== null),
              l &&
                ((a = e.child),
                (u = null),
                a.alternate !== null &&
                  a.alternate.memoizedState !== null &&
                  a.alternate.memoizedState.cachePool !== null &&
                  (u = a.alternate.memoizedState.cachePool.pool),
                (n = null),
                a.memoizedState !== null &&
                  a.memoizedState.cachePool !== null &&
                  (n = a.memoizedState.cachePool.pool),
                n !== u && (a.flags |= 2048)),
              l !== t && l && (e.child.flags |= 8192),
              Dn(e, e.updateQueue),
              At(e),
              null)
        );
      case 4:
        return (Ct(), t === null && oc(e.stateNode.containerInfo), At(e), null);
      case 10:
        return (Ve(e.type), At(e), null);
      case 19:
        if ((N(Ut), (a = e.memoizedState), a === null)) return (At(e), null);
        if (((u = (e.flags & 128) !== 0), (n = a.rendering), n === null))
          if (u) du(a, !1);
          else {
            if (Rt !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null; ) {
                if (((n = yn(t)), n !== null)) {
                  for (
                    e.flags |= 128,
                      du(a, !1),
                      t = n.updateQueue,
                      e.updateQueue = t,
                      Dn(e, t),
                      e.subtreeFlags = 0,
                      t = l,
                      l = e.child;
                    l !== null;
                  )
                    (Fr(l, t), (l = l.sibling));
                  return (
                    Y(Ut, (Ut.current & 1) | 2),
                    ft && Qe(e, a.treeForkCount),
                    e.child
                  );
                }
                t = t.sibling;
              }
            a.tail !== null &&
              ne() > Nn &&
              ((e.flags |= 128), (u = !0), du(a, !1), (e.lanes = 4194304));
          }
        else {
          if (!u)
            if (((t = yn(n)), t !== null)) {
              if (
                ((e.flags |= 128),
                (u = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                Dn(e, t),
                du(a, !0),
                a.tail === null &&
                  a.tailMode === "hidden" &&
                  !n.alternate &&
                  !ft)
              )
                return (At(e), null);
            } else
              2 * ne() - a.renderingStartTime > Nn &&
                l !== 536870912 &&
                ((e.flags |= 128), (u = !0), du(a, !1), (e.lanes = 4194304));
          a.isBackwards
            ? ((n.sibling = e.child), (e.child = n))
            : ((t = a.last),
              t !== null ? (t.sibling = n) : (e.child = n),
              (a.last = n));
        }
        return a.tail !== null
          ? ((t = a.tail),
            (a.rendering = t),
            (a.tail = t.sibling),
            (a.renderingStartTime = ne()),
            (t.sibling = null),
            (l = Ut.current),
            Y(Ut, u ? (l & 1) | 2 : l & 1),
            ft && Qe(e, a.treeForkCount),
            t)
          : (At(e), null);
      case 22:
      case 23:
        return (
          se(e),
          sf(),
          (a = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== a && (e.flags |= 8192)
            : a && (e.flags |= 8192),
          a
            ? (l & 536870912) !== 0 &&
              (e.flags & 128) === 0 &&
              (At(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : At(e),
          (l = e.updateQueue),
          l !== null && Dn(e, l.retryQueue),
          (l = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (l = t.memoizedState.cachePool.pool),
          (a = null),
          e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (a = e.memoizedState.cachePool.pool),
          a !== l && (e.flags |= 2048),
          t !== null && N(Ql),
          null
        );
      case 24:
        return (
          (l = null),
          t !== null && (l = t.memoizedState.cache),
          e.memoizedState.cache !== l && (e.flags |= 2048),
          Ve(Nt),
          At(e),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(c(156, e.tag));
  }
  function ry(t, e) {
    switch ((Wi(e), e.tag)) {
      case 1:
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          Ve(Nt),
          Ct(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return (Yu(e), null);
      case 31:
        if (e.memoizedState !== null) {
          if ((se(e), e.alternate === null)) throw Error(c(340));
          Ll();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 13:
        if (
          (se(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(c(340));
          Ll();
        }
        return (
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return (N(Ut), null);
      case 4:
        return (Ct(), null);
      case 10:
        return (Ve(e.type), null);
      case 22:
      case 23:
        return (
          se(e),
          sf(),
          t !== null && N(Ql),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 24:
        return (Ve(Nt), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Os(t, e) {
    switch ((Wi(e), e.tag)) {
      case 3:
        (Ve(Nt), Ct());
        break;
      case 26:
      case 27:
      case 5:
        Yu(e);
        break;
      case 4:
        Ct();
        break;
      case 31:
        e.memoizedState !== null && se(e);
        break;
      case 13:
        se(e);
        break;
      case 19:
        N(Ut);
        break;
      case 10:
        Ve(e.type);
        break;
      case 22:
      case 23:
        (se(e), sf(), t !== null && N(Ql));
        break;
      case 24:
        Ve(Nt);
    }
  }
  function hu(t, e) {
    try {
      var l = e.updateQueue,
        a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        l = u;
        do {
          if ((l.tag & t) === t) {
            a = void 0;
            var n = l.create,
              i = l.inst;
            ((a = n()), (i.destroy = a));
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (r) {
      yt(e, e.return, r);
    }
  }
  function vl(t, e, l) {
    try {
      var a = e.updateQueue,
        u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var n = u.next;
        a = n;
        do {
          if ((a.tag & t) === t) {
            var i = a.inst,
              r = i.destroy;
            if (r !== void 0) {
              ((i.destroy = void 0), (u = e));
              var h = l,
                T = r;
              try {
                T();
              } catch (M) {
                yt(u, h, M);
              }
            }
          }
          a = a.next;
        } while (a !== n);
      }
    } catch (M) {
      yt(e, e.return, M);
    }
  }
  function _s(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var l = t.stateNode;
      try {
        vo(e, l);
      } catch (a) {
        yt(t, t.return, a);
      }
    }
  }
  function Ms(t, e, l) {
    ((l.props = Jl(t.type, t.memoizedProps)), (l.state = t.memoizedState));
    try {
      l.componentWillUnmount();
    } catch (a) {
      yt(t, e, a);
    }
  }
  function mu(t, e) {
    try {
      var l = t.ref;
      if (l !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof l == "function" ? (t.refCleanup = l(a)) : (l.current = a);
      }
    } catch (u) {
      yt(t, e, u);
    }
  }
  function xe(t, e) {
    var l = t.ref,
      a = t.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          yt(t, e, u);
        } finally {
          ((t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null));
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (u) {
          yt(t, e, u);
        }
      else l.current = null;
  }
  function Ds(t) {
    var e = t.type,
      l = t.memoizedProps,
      a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break t;
        case "img":
          l.src ? (a.src = l.src) : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (u) {
      yt(t, t.return, u);
    }
  }
  function Zf(t, e, l) {
    try {
      var a = t.stateNode;
      (Uy(a, t.type, l, e), (a[kt] = e));
    } catch (u) {
      yt(t, t.return, u);
    }
  }
  function Rs(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && zl(t.type)) ||
      t.tag === 4
    );
  }
  function Vf(t) {
    t: for (;;) {
      for (; t.sibling === null; ) {
        if (t.return === null || Rs(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
      ) {
        if (
          (t.tag === 27 && zl(t.type)) ||
          t.flags & 2 ||
          t.child === null ||
          t.tag === 4
        )
          continue t;
        ((t.child.return = t), (t = t.child));
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function wf(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      ((t = t.stateNode),
        e
          ? (l.nodeType === 9
              ? l.body
              : l.nodeName === "HTML"
                ? l.ownerDocument.body
                : l
            ).insertBefore(t, e)
          : ((e =
              l.nodeType === 9
                ? l.body
                : l.nodeName === "HTML"
                  ? l.ownerDocument.body
                  : l),
            e.appendChild(t),
            (l = l._reactRootContainer),
            l != null || e.onclick !== null || (e.onclick = Le)));
    else if (
      a !== 4 &&
      (a === 27 && zl(t.type) && ((l = t.stateNode), (e = null)),
      (t = t.child),
      t !== null)
    )
      for (wf(t, e, l), t = t.sibling; t !== null; )
        (wf(t, e, l), (t = t.sibling));
  }
  function Rn(t, e, l) {
    var a = t.tag;
    if (a === 5 || a === 6)
      ((t = t.stateNode), e ? l.insertBefore(t, e) : l.appendChild(t));
    else if (
      a !== 4 &&
      (a === 27 && zl(t.type) && (l = t.stateNode), (t = t.child), t !== null)
    )
      for (Rn(t, e, l), t = t.sibling; t !== null; )
        (Rn(t, e, l), (t = t.sibling));
  }
  function Cs(t) {
    var e = t.stateNode,
      l = t.memoizedProps;
    try {
      for (var a = t.type, u = e.attributes; u.length; )
        e.removeAttributeNode(u[0]);
      (wt(e, a, l), (e[Xt] = t), (e[kt] = l));
    } catch (n) {
      yt(t, t.return, n);
    }
  }
  var We = !1,
    qt = !1,
    Kf = !1,
    Us = typeof WeakSet == "function" ? WeakSet : Set,
    Gt = null;
  function oy(t, e) {
    if (((t = t.containerInfo), (hc = kn), (t = Qr(t)), Yi(t))) {
      if ("selectionStart" in t)
        var l = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          l = ((l = t.ownerDocument) && l.defaultView) || window;
          var a = l.getSelection && l.getSelection();
          if (a && a.rangeCount !== 0) {
            l = a.anchorNode;
            var u = a.anchorOffset,
              n = a.focusNode;
            a = a.focusOffset;
            try {
              (l.nodeType, n.nodeType);
            } catch {
              l = null;
              break t;
            }
            var i = 0,
              r = -1,
              h = -1,
              T = 0,
              M = 0,
              x = t,
              z = null;
            e: for (;;) {
              for (
                var A;
                x !== l || (u !== 0 && x.nodeType !== 3) || (r = i + u),
                  x !== n || (a !== 0 && x.nodeType !== 3) || (h = i + a),
                  x.nodeType === 3 && (i += x.nodeValue.length),
                  (A = x.firstChild) !== null;
              )
                ((z = x), (x = A));
              for (;;) {
                if (x === t) break e;
                if (
                  (z === l && ++T === u && (r = i),
                  z === n && ++M === a && (h = i),
                  (A = x.nextSibling) !== null)
                )
                  break;
                ((x = z), (z = x.parentNode));
              }
              x = A;
            }
            l = r === -1 || h === -1 ? null : { start: r, end: h };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (
      mc = { focusedElem: t, selectionRange: l }, kn = !1, Gt = e;
      Gt !== null;
    )
      if (
        ((e = Gt), (t = e.child), (e.subtreeFlags & 1028) !== 0 && t !== null)
      )
        ((t.return = e), (Gt = t));
      else
        for (; Gt !== null; ) {
          switch (((e = Gt), (n = e.alternate), (t = e.flags), e.tag)) {
            case 0:
              if (
                (t & 4) !== 0 &&
                ((t = e.updateQueue),
                (t = t !== null ? t.events : null),
                t !== null)
              )
                for (l = 0; l < t.length; l++)
                  ((u = t[l]), (u.ref.impl = u.nextImpl));
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && n !== null) {
                ((t = void 0),
                  (l = e),
                  (u = n.memoizedProps),
                  (n = n.memoizedState),
                  (a = l.stateNode));
                try {
                  var Q = Jl(l.type, u);
                  ((t = a.getSnapshotBeforeUpdate(Q, n)),
                    (a.__reactInternalSnapshotBeforeUpdate = t));
                } catch (J) {
                  yt(l, l.return, J);
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (
                  ((t = e.stateNode.containerInfo), (l = t.nodeType), l === 9)
                )
                  gc(t);
                else if (l === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      gc(t);
                      break;
                    default:
                      t.textContent = "";
                  }
              }
              break;
            case 5:
            case 26:
            case 27:
            case 6:
            case 4:
            case 17:
              break;
            default:
              if ((t & 1024) !== 0) throw Error(c(163));
          }
          if (((t = e.sibling), t !== null)) {
            ((t.return = e.return), (Gt = t));
            break;
          }
          Gt = e.return;
        }
  }
  function xs(t, e, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (Fe(t, l), a & 4 && hu(5, l));
        break;
      case 1:
        if ((Fe(t, l), a & 4))
          if (((t = l.stateNode), e === null))
            try {
              t.componentDidMount();
            } catch (i) {
              yt(l, l.return, i);
            }
          else {
            var u = Jl(l.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(u, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (i) {
              yt(l, l.return, i);
            }
          }
        (a & 64 && _s(l), a & 512 && mu(l, l.return));
        break;
      case 3:
        if ((Fe(t, l), a & 64 && ((t = l.updateQueue), t !== null))) {
          if (((e = null), l.child !== null))
            switch (l.child.tag) {
              case 27:
              case 5:
                e = l.child.stateNode;
                break;
              case 1:
                e = l.child.stateNode;
            }
          try {
            vo(t, e);
          } catch (i) {
            yt(l, l.return, i);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Cs(l);
      case 26:
      case 5:
        (Fe(t, l), e === null && a & 4 && Ds(l), a & 512 && mu(l, l.return));
        break;
      case 12:
        Fe(t, l);
        break;
      case 31:
        (Fe(t, l), a & 4 && Bs(t, l));
        break;
      case 13:
        (Fe(t, l),
          a & 4 && qs(t, l),
          a & 64 &&
            ((t = l.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((l = Sy.bind(null, l)), Ly(t, l)))));
        break;
      case 22:
        if (((a = l.memoizedState !== null || We), !a)) {
          ((e = (e !== null && e.memoizedState !== null) || qt), (u = We));
          var n = qt;
          ((We = a),
            (qt = e) && !n ? Ie(t, l, (l.subtreeFlags & 8772) !== 0) : Fe(t, l),
            (We = u),
            (qt = n));
        }
        break;
      case 30:
        break;
      default:
        Fe(t, l);
    }
  }
  function Ns(t) {
    var e = t.alternate;
    (e !== null && ((t.alternate = null), Ns(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && Ei(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  var Ot = null,
    It = !1;
  function ke(t, e, l) {
    for (l = l.child; l !== null; ) (Hs(t, e, l), (l = l.sibling));
  }
  function Hs(t, e, l) {
    if (ie && typeof ie.onCommitFiberUnmount == "function")
      try {
        ie.onCommitFiberUnmount(Ya, l);
      } catch {}
    switch (l.tag) {
      case 26:
        (qt || xe(l, e),
          ke(t, e, l),
          l.memoizedState
            ? l.memoizedState.count--
            : l.stateNode && ((l = l.stateNode), l.parentNode.removeChild(l)));
        break;
      case 27:
        qt || xe(l, e);
        var a = Ot,
          u = It;
        (zl(l.type) && ((Ot = l.stateNode), (It = !1)),
          ke(t, e, l),
          zu(l.stateNode),
          (Ot = a),
          (It = u));
        break;
      case 5:
        qt || xe(l, e);
      case 6:
        if (
          ((a = Ot),
          (u = It),
          (Ot = null),
          ke(t, e, l),
          (Ot = a),
          (It = u),
          Ot !== null)
        )
          if (It)
            try {
              (Ot.nodeType === 9
                ? Ot.body
                : Ot.nodeName === "HTML"
                  ? Ot.ownerDocument.body
                  : Ot
              ).removeChild(l.stateNode);
            } catch (n) {
              yt(l, e, n);
            }
          else
            try {
              Ot.removeChild(l.stateNode);
            } catch (n) {
              yt(l, e, n);
            }
        break;
      case 18:
        Ot !== null &&
          (It
            ? ((t = Ot),
              _d(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t,
                l.stateNode,
              ),
              Ha(t))
            : _d(Ot, l.stateNode));
        break;
      case 4:
        ((a = Ot),
          (u = It),
          (Ot = l.stateNode.containerInfo),
          (It = !0),
          ke(t, e, l),
          (Ot = a),
          (It = u));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (vl(2, l, e), qt || vl(4, l, e), ke(t, e, l));
        break;
      case 1:
        (qt ||
          (xe(l, e),
          (a = l.stateNode),
          typeof a.componentWillUnmount == "function" && Ms(l, e, a)),
          ke(t, e, l));
        break;
      case 21:
        ke(t, e, l);
        break;
      case 22:
        ((qt = (a = qt) || l.memoizedState !== null), ke(t, e, l), (qt = a));
        break;
      default:
        ke(t, e, l);
    }
  }
  function Bs(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
    ) {
      t = t.dehydrated;
      try {
        Ha(t);
      } catch (l) {
        yt(e, e.return, l);
      }
    }
  }
  function qs(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        Ha(t);
      } catch (l) {
        yt(e, e.return, l);
      }
  }
  function sy(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return (e === null && (e = t.stateNode = new Us()), e);
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new Us()),
          e
        );
      default:
        throw Error(c(435, t.tag));
    }
  }
  function Cn(t, e) {
    var l = sy(t);
    e.forEach(function (a) {
      if (!l.has(a)) {
        l.add(a);
        var u = by.bind(null, t, a);
        a.then(u, u);
      }
    });
  }
  function Pt(t, e) {
    var l = e.deletions;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var u = l[a],
          n = t,
          i = e,
          r = i;
        t: for (; r !== null; ) {
          switch (r.tag) {
            case 27:
              if (zl(r.type)) {
                ((Ot = r.stateNode), (It = !1));
                break t;
              }
              break;
            case 5:
              ((Ot = r.stateNode), (It = !1));
              break t;
            case 3:
            case 4:
              ((Ot = r.stateNode.containerInfo), (It = !0));
              break t;
          }
          r = r.return;
        }
        if (Ot === null) throw Error(c(160));
        (Hs(n, i, u),
          (Ot = null),
          (It = !1),
          (n = u.alternate),
          n !== null && (n.return = null),
          (u.return = null));
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; ) (js(e, t), (e = e.sibling));
  }
  var Me = null;
  function js(t, e) {
    var l = t.alternate,
      a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        (Pt(e, t),
          te(t),
          a & 4 && (vl(3, t, t.return), hu(3, t), vl(5, t, t.return)));
        break;
      case 1:
        (Pt(e, t),
          te(t),
          a & 512 && (qt || l === null || xe(l, l.return)),
          a & 64 &&
            We &&
            ((t = t.updateQueue),
            t !== null &&
              ((a = t.callbacks),
              a !== null &&
                ((l = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = l === null ? a : l.concat(a))))));
        break;
      case 26:
        var u = Me;
        if (
          (Pt(e, t),
          te(t),
          a & 512 && (qt || l === null || xe(l, l.return)),
          a & 4)
        ) {
          var n = l !== null ? l.memoizedState : null;
          if (((a = t.memoizedState), l === null))
            if (a === null)
              if (t.stateNode === null) {
                t: {
                  ((a = t.type),
                    (l = t.memoizedProps),
                    (u = u.ownerDocument || u));
                  e: switch (a) {
                    case "title":
                      ((n = u.getElementsByTagName("title")[0]),
                        (!n ||
                          n[Xa] ||
                          n[Xt] ||
                          n.namespaceURI === "http://www.w3.org/2000/svg" ||
                          n.hasAttribute("itemprop")) &&
                          ((n = u.createElement(a)),
                          u.head.insertBefore(
                            n,
                            u.querySelector("head > title"),
                          )),
                        wt(n, a, l),
                        (n[Xt] = t),
                        Lt(n),
                        (a = n));
                      break t;
                    case "link":
                      var i = jd("link", "href", u).get(a + (l.href || ""));
                      if (i) {
                        for (var r = 0; r < i.length; r++)
                          if (
                            ((n = i[r]),
                            n.getAttribute("href") ===
                              (l.href == null || l.href === ""
                                ? null
                                : l.href) &&
                              n.getAttribute("rel") ===
                                (l.rel == null ? null : l.rel) &&
                              n.getAttribute("title") ===
                                (l.title == null ? null : l.title) &&
                              n.getAttribute("crossorigin") ===
                                (l.crossOrigin == null ? null : l.crossOrigin))
                          ) {
                            i.splice(r, 1);
                            break e;
                          }
                      }
                      ((n = u.createElement(a)),
                        wt(n, a, l),
                        u.head.appendChild(n));
                      break;
                    case "meta":
                      if (
                        (i = jd("meta", "content", u).get(
                          a + (l.content || ""),
                        ))
                      ) {
                        for (r = 0; r < i.length; r++)
                          if (
                            ((n = i[r]),
                            n.getAttribute("content") ===
                              (l.content == null ? null : "" + l.content) &&
                              n.getAttribute("name") ===
                                (l.name == null ? null : l.name) &&
                              n.getAttribute("property") ===
                                (l.property == null ? null : l.property) &&
                              n.getAttribute("http-equiv") ===
                                (l.httpEquiv == null ? null : l.httpEquiv) &&
                              n.getAttribute("charset") ===
                                (l.charSet == null ? null : l.charSet))
                          ) {
                            i.splice(r, 1);
                            break e;
                          }
                      }
                      ((n = u.createElement(a)),
                        wt(n, a, l),
                        u.head.appendChild(n));
                      break;
                    default:
                      throw Error(c(468, a));
                  }
                  ((n[Xt] = t), Lt(n), (a = n));
                }
                t.stateNode = a;
              } else Yd(u, t.type, t.stateNode);
            else t.stateNode = qd(u, a, t.memoizedProps);
          else
            n !== a
              ? (n === null
                  ? l.stateNode !== null &&
                    ((l = l.stateNode), l.parentNode.removeChild(l))
                  : n.count--,
                a === null
                  ? Yd(u, t.type, t.stateNode)
                  : qd(u, a, t.memoizedProps))
              : a === null &&
                t.stateNode !== null &&
                Zf(t, t.memoizedProps, l.memoizedProps);
        }
        break;
      case 27:
        (Pt(e, t),
          te(t),
          a & 512 && (qt || l === null || xe(l, l.return)),
          l !== null && a & 4 && Zf(t, t.memoizedProps, l.memoizedProps));
        break;
      case 5:
        if (
          (Pt(e, t),
          te(t),
          a & 512 && (qt || l === null || xe(l, l.return)),
          t.flags & 32)
        ) {
          u = t.stateNode;
          try {
            aa(u, "");
          } catch (Q) {
            yt(t, t.return, Q);
          }
        }
        (a & 4 &&
          t.stateNode != null &&
          ((u = t.memoizedProps), Zf(t, u, l !== null ? l.memoizedProps : u)),
          a & 1024 && (Kf = !0));
        break;
      case 6:
        if ((Pt(e, t), te(t), a & 4)) {
          if (t.stateNode === null) throw Error(c(162));
          ((a = t.memoizedProps), (l = t.stateNode));
          try {
            l.nodeValue = a;
          } catch (Q) {
            yt(t, t.return, Q);
          }
        }
        break;
      case 3:
        if (
          ((Kn = null),
          (u = Me),
          (Me = Vn(e.containerInfo)),
          Pt(e, t),
          (Me = u),
          te(t),
          a & 4 && l !== null && l.memoizedState.isDehydrated)
        )
          try {
            Ha(e.containerInfo);
          } catch (Q) {
            yt(t, t.return, Q);
          }
        Kf && ((Kf = !1), Ys(t));
        break;
      case 4:
        ((a = Me),
          (Me = Vn(t.stateNode.containerInfo)),
          Pt(e, t),
          te(t),
          (Me = a));
        break;
      case 12:
        (Pt(e, t), te(t));
        break;
      case 31:
        (Pt(e, t),
          te(t),
          a & 4 &&
            ((a = t.updateQueue),
            a !== null && ((t.updateQueue = null), Cn(t, a))));
        break;
      case 13:
        (Pt(e, t),
          te(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (l !== null && l.memoizedState !== null) &&
            (xn = ne()),
          a & 4 &&
            ((a = t.updateQueue),
            a !== null && ((t.updateQueue = null), Cn(t, a))));
        break;
      case 22:
        u = t.memoizedState !== null;
        var h = l !== null && l.memoizedState !== null,
          T = We,
          M = qt;
        if (
          ((We = T || u),
          (qt = M || h),
          Pt(e, t),
          (qt = M),
          (We = T),
          te(t),
          a & 8192)
        )
          t: for (
            e = t.stateNode,
              e._visibility = u ? e._visibility & -2 : e._visibility | 1,
              u && (l === null || h || We || qt || $l(t)),
              l = null,
              e = t;
            ;
          ) {
            if (e.tag === 5 || e.tag === 26) {
              if (l === null) {
                h = l = e;
                try {
                  if (((n = h.stateNode), u))
                    ((i = n.style),
                      typeof i.setProperty == "function"
                        ? i.setProperty("display", "none", "important")
                        : (i.display = "none"));
                  else {
                    r = h.stateNode;
                    var x = h.memoizedProps.style,
                      z =
                        x != null && x.hasOwnProperty("display")
                          ? x.display
                          : null;
                    r.style.display =
                      z == null || typeof z == "boolean" ? "" : ("" + z).trim();
                  }
                } catch (Q) {
                  yt(h, h.return, Q);
                }
              }
            } else if (e.tag === 6) {
              if (l === null) {
                h = e;
                try {
                  h.stateNode.nodeValue = u ? "" : h.memoizedProps;
                } catch (Q) {
                  yt(h, h.return, Q);
                }
              }
            } else if (e.tag === 18) {
              if (l === null) {
                h = e;
                try {
                  var A = h.stateNode;
                  u ? Md(A, !0) : Md(h.stateNode, !1);
                } catch (Q) {
                  yt(h, h.return, Q);
                }
              }
            } else if (
              ((e.tag !== 22 && e.tag !== 23) ||
                e.memoizedState === null ||
                e === t) &&
              e.child !== null
            ) {
              ((e.child.return = e), (e = e.child));
              continue;
            }
            if (e === t) break t;
            for (; e.sibling === null; ) {
              if (e.return === null || e.return === t) break t;
              (l === e && (l = null), (e = e.return));
            }
            (l === e && (l = null),
              (e.sibling.return = e.return),
              (e = e.sibling));
          }
        a & 4 &&
          ((a = t.updateQueue),
          a !== null &&
            ((l = a.retryQueue),
            l !== null && ((a.retryQueue = null), Cn(t, l))));
        break;
      case 19:
        (Pt(e, t),
          te(t),
          a & 4 &&
            ((a = t.updateQueue),
            a !== null && ((t.updateQueue = null), Cn(t, a))));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        (Pt(e, t), te(t));
    }
  }
  function te(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var l, a = t.return; a !== null; ) {
          if (Rs(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        if (l == null) throw Error(c(160));
        switch (l.tag) {
          case 27:
            var u = l.stateNode,
              n = Vf(t);
            Rn(t, n, u);
            break;
          case 5:
            var i = l.stateNode;
            l.flags & 32 && (aa(i, ""), (l.flags &= -33));
            var r = Vf(t);
            Rn(t, r, i);
            break;
          case 3:
          case 4:
            var h = l.stateNode.containerInfo,
              T = Vf(t);
            wf(t, T, h);
            break;
          default:
            throw Error(c(161));
        }
      } catch (M) {
        yt(t, t.return, M);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Ys(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        (Ys(e),
          e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
          (t = t.sibling));
      }
  }
  function Fe(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; ) (xs(t, e.alternate, e), (e = e.sibling));
  }
  function $l(t) {
    for (t = t.child; t !== null; ) {
      var e = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (vl(4, e, e.return), $l(e));
          break;
        case 1:
          xe(e, e.return);
          var l = e.stateNode;
          (typeof l.componentWillUnmount == "function" && Ms(e, e.return, l),
            $l(e));
          break;
        case 27:
          zu(e.stateNode);
        case 26:
        case 5:
          (xe(e, e.return), $l(e));
          break;
        case 22:
          e.memoizedState === null && $l(e);
          break;
        case 30:
          $l(e);
          break;
        default:
          $l(e);
      }
      t = t.sibling;
    }
  }
  function Ie(t, e, l) {
    for (l = l && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null; ) {
      var a = e.alternate,
        u = t,
        n = e,
        i = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          (Ie(u, n, l), hu(4, n));
          break;
        case 1:
          if (
            (Ie(u, n, l),
            (a = n),
            (u = a.stateNode),
            typeof u.componentDidMount == "function")
          )
            try {
              u.componentDidMount();
            } catch (T) {
              yt(a, a.return, T);
            }
          if (((a = n), (u = a.updateQueue), u !== null)) {
            var r = a.stateNode;
            try {
              var h = u.shared.hiddenCallbacks;
              if (h !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < h.length; u++)
                  yo(h[u], r);
            } catch (T) {
              yt(a, a.return, T);
            }
          }
          (l && i & 64 && _s(n), mu(n, n.return));
          break;
        case 27:
          Cs(n);
        case 26:
        case 5:
          (Ie(u, n, l), l && a === null && i & 4 && Ds(n), mu(n, n.return));
          break;
        case 12:
          Ie(u, n, l);
          break;
        case 31:
          (Ie(u, n, l), l && i & 4 && Bs(u, n));
          break;
        case 13:
          (Ie(u, n, l), l && i & 4 && qs(u, n));
          break;
        case 22:
          (n.memoizedState === null && Ie(u, n, l), mu(n, n.return));
          break;
        case 30:
          break;
        default:
          Ie(u, n, l);
      }
      e = e.sibling;
    }
  }
  function Jf(t, e) {
    var l = null;
    (t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (l = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (t = e.memoizedState.cachePool.pool),
      t !== l && (t != null && t.refCount++, l != null && tu(l)));
  }
  function $f(t, e) {
    ((t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && tu(t)));
  }
  function De(t, e, l, a) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) (Ls(t, e, l, a), (e = e.sibling));
  }
  function Ls(t, e, l, a) {
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (De(t, e, l, a), u & 2048 && hu(9, e));
        break;
      case 1:
        De(t, e, l, a);
        break;
      case 3:
        (De(t, e, l, a),
          u & 2048 &&
            ((t = null),
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            (e = e.memoizedState.cache),
            e !== t && (e.refCount++, t != null && tu(t))));
        break;
      case 12:
        if (u & 2048) {
          (De(t, e, l, a), (t = e.stateNode));
          try {
            var n = e.memoizedProps,
              i = n.id,
              r = n.onPostCommit;
            typeof r == "function" &&
              r(
                i,
                e.alternate === null ? "mount" : "update",
                t.passiveEffectDuration,
                -0,
              );
          } catch (h) {
            yt(e, e.return, h);
          }
        } else De(t, e, l, a);
        break;
      case 31:
        De(t, e, l, a);
        break;
      case 13:
        De(t, e, l, a);
        break;
      case 23:
        break;
      case 22:
        ((n = e.stateNode),
          (i = e.alternate),
          e.memoizedState !== null
            ? n._visibility & 2
              ? De(t, e, l, a)
              : yu(t, e)
            : n._visibility & 2
              ? De(t, e, l, a)
              : ((n._visibility |= 2),
                za(t, e, l, a, (e.subtreeFlags & 10256) !== 0 || !1)),
          u & 2048 && Jf(i, e));
        break;
      case 24:
        (De(t, e, l, a), u & 2048 && $f(e.alternate, e));
        break;
      default:
        De(t, e, l, a);
    }
  }
  function za(t, e, l, a, u) {
    for (
      u = u && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
      e !== null;
    ) {
      var n = t,
        i = e,
        r = l,
        h = a,
        T = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          (za(n, i, r, h, u), hu(8, i));
          break;
        case 23:
          break;
        case 22:
          var M = i.stateNode;
          (i.memoizedState !== null
            ? M._visibility & 2
              ? za(n, i, r, h, u)
              : yu(n, i)
            : ((M._visibility |= 2), za(n, i, r, h, u)),
            u && T & 2048 && Jf(i.alternate, i));
          break;
        case 24:
          (za(n, i, r, h, u), u && T & 2048 && $f(i.alternate, i));
          break;
        default:
          za(n, i, r, h, u);
      }
      e = e.sibling;
    }
  }
  function yu(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var l = t,
          a = e,
          u = a.flags;
        switch (a.tag) {
          case 22:
            (yu(l, a), u & 2048 && Jf(a.alternate, a));
            break;
          case 24:
            (yu(l, a), u & 2048 && $f(a.alternate, a));
            break;
          default:
            yu(l, a);
        }
        e = e.sibling;
      }
  }
  var vu = 8192;
  function Aa(t, e, l) {
    if (t.subtreeFlags & vu)
      for (t = t.child; t !== null; ) (Gs(t, e, l), (t = t.sibling));
  }
  function Gs(t, e, l) {
    switch (t.tag) {
      case 26:
        (Aa(t, e, l),
          t.flags & vu &&
            t.memoizedState !== null &&
            Fy(l, Me, t.memoizedState, t.memoizedProps));
        break;
      case 5:
        Aa(t, e, l);
        break;
      case 3:
      case 4:
        var a = Me;
        ((Me = Vn(t.stateNode.containerInfo)), Aa(t, e, l), (Me = a));
        break;
      case 22:
        t.memoizedState === null &&
          ((a = t.alternate),
          a !== null && a.memoizedState !== null
            ? ((a = vu), (vu = 16777216), Aa(t, e, l), (vu = a))
            : Aa(t, e, l));
        break;
      default:
        Aa(t, e, l);
    }
  }
  function Xs(t) {
    var e = t.alternate;
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null;
      do ((e = t.sibling), (t.sibling = null), (t = e));
      while (t !== null);
    }
  }
  function gu(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          ((Gt = a), Zs(a, t));
        }
      Xs(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) (Qs(t), (t = t.sibling));
  }
  function Qs(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (gu(t), t.flags & 2048 && vl(9, t, t.return));
        break;
      case 3:
        gu(t);
        break;
      case 12:
        gu(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null &&
        e._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), Un(t))
          : gu(t);
        break;
      default:
        gu(t);
    }
  }
  function Un(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var l = 0; l < e.length; l++) {
          var a = e[l];
          ((Gt = a), Zs(a, t));
        }
      Xs(t);
    }
    for (t = t.child; t !== null; ) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          (vl(8, e, e.return), Un(e));
          break;
        case 22:
          ((l = e.stateNode),
            l._visibility & 2 && ((l._visibility &= -3), Un(e)));
          break;
        default:
          Un(e);
      }
      t = t.sibling;
    }
  }
  function Zs(t, e) {
    for (; Gt !== null; ) {
      var l = Gt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          vl(8, l, e);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          tu(l.memoizedState.cache);
      }
      if (((a = l.child), a !== null)) ((a.return = l), (Gt = a));
      else
        t: for (l = t; Gt !== null; ) {
          a = Gt;
          var u = a.sibling,
            n = a.return;
          if ((Ns(a), a === l)) {
            Gt = null;
            break t;
          }
          if (u !== null) {
            ((u.return = n), (Gt = u));
            break t;
          }
          Gt = n;
        }
    }
  }
  var dy = {
      getCacheForType: function (t) {
        var e = Zt(Nt),
          l = e.data.get(t);
        return (l === void 0 && ((l = t()), e.data.set(t, l)), l);
      },
      cacheSignal: function () {
        return Zt(Nt).controller.signal;
      },
    },
    hy = typeof WeakMap == "function" ? WeakMap : Map,
    st = 0,
    Et = null,
    at = null,
    nt = 0,
    mt = 0,
    de = null,
    gl = !1,
    Oa = !1,
    Wf = !1,
    Pe = 0,
    Rt = 0,
    pl = 0,
    Wl = 0,
    kf = 0,
    he = 0,
    _a = 0,
    pu = null,
    ee = null,
    Ff = !1,
    xn = 0,
    Vs = 0,
    Nn = 1 / 0,
    Hn = null,
    Sl = null,
    Yt = 0,
    bl = null,
    Ma = null,
    tl = 0,
    If = 0,
    Pf = null,
    ws = null,
    Su = 0,
    tc = null;
  function me() {
    return (st & 2) !== 0 && nt !== 0 ? nt & -nt : C.T !== null ? ic() : ir();
  }
  function Ks() {
    if (he === 0)
      if ((nt & 536870912) === 0 || ft) {
        var t = Xu;
        ((Xu <<= 1), (Xu & 3932160) === 0 && (Xu = 262144), (he = t));
      } else he = 536870912;
    return ((t = oe.current), t !== null && (t.flags |= 32), he);
  }
  function le(t, e, l) {
    (((t === Et && (mt === 2 || mt === 9)) || t.cancelPendingCommit !== null) &&
      (Da(t, 0), El(t, nt, he, !1)),
      Ga(t, l),
      ((st & 2) === 0 || t !== Et) &&
        (t === Et &&
          ((st & 2) === 0 && (Wl |= l), Rt === 4 && El(t, nt, he, !1)),
        Ne(t)));
  }
  function Js(t, e, l) {
    if ((st & 6) !== 0) throw Error(c(327));
    var a = (!l && (e & 127) === 0 && (e & t.expiredLanes) === 0) || La(t, e),
      u = a ? vy(t, e) : lc(t, e, !0),
      n = a;
    do {
      if (u === 0) {
        Oa && !a && El(t, e, 0, !1);
        break;
      } else {
        if (((l = t.current.alternate), n && !my(l))) {
          ((u = lc(t, e, !1)), (n = !1));
          continue;
        }
        if (u === 2) {
          if (((n = e), t.errorRecoveryDisabledLanes & n)) var i = 0;
          else
            ((i = t.pendingLanes & -536870913),
              (i = i !== 0 ? i : i & 536870912 ? 536870912 : 0));
          if (i !== 0) {
            e = i;
            t: {
              var r = t;
              u = pu;
              var h = r.current.memoizedState.isDehydrated;
              if ((h && (Da(r, i).flags |= 256), (i = lc(r, i, !1)), i !== 2)) {
                if (Wf && !h) {
                  ((r.errorRecoveryDisabledLanes |= n), (Wl |= n), (u = 4));
                  break t;
                }
                ((n = ee),
                  (ee = u),
                  n !== null &&
                    (ee === null ? (ee = n) : ee.push.apply(ee, n)));
              }
              u = i;
            }
            if (((n = !1), u !== 2)) continue;
          }
        }
        if (u === 1) {
          (Da(t, 0), El(t, e, 0, !0));
          break;
        }
        t: {
          switch (((a = t), (n = u), n)) {
            case 0:
            case 1:
              throw Error(c(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              El(a, e, he, !gl);
              break t;
            case 2:
              ee = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(c(329));
          }
          if ((e & 62914560) === e && ((u = xn + 300 - ne()), 10 < u)) {
            if ((El(a, e, he, !gl), Zu(a, 0, !0) !== 0)) break t;
            ((tl = e),
              (a.timeoutHandle = Ad(
                $s.bind(
                  null,
                  a,
                  l,
                  ee,
                  Hn,
                  Ff,
                  e,
                  he,
                  Wl,
                  _a,
                  gl,
                  n,
                  "Throttled",
                  -0,
                  0,
                ),
                u,
              )));
            break t;
          }
          $s(a, l, ee, Hn, Ff, e, he, Wl, _a, gl, n, null, -0, 0);
        }
      }
      break;
    } while (!0);
    Ne(t);
  }
  function $s(t, e, l, a, u, n, i, r, h, T, M, x, z, A) {
    if (
      ((t.timeoutHandle = -1),
      (x = e.subtreeFlags),
      x & 8192 || (x & 16785408) === 16785408)
    ) {
      ((x = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: Le,
      }),
        Gs(e, n, x));
      var Q =
        (n & 62914560) === n ? xn - ne() : (n & 4194048) === n ? Vs - ne() : 0;
      if (((Q = Iy(x, Q)), Q !== null)) {
        ((tl = n),
          (t.cancelPendingCommit = Q(
            ld.bind(null, t, e, n, l, a, u, i, r, h, M, x, null, z, A),
          )),
          El(t, n, i, !T));
        return;
      }
    }
    ld(t, e, n, l, a, u, i, r, h);
  }
  function my(t) {
    for (var e = t; ; ) {
      var l = e.tag;
      if (
        (l === 0 || l === 11 || l === 15) &&
        e.flags & 16384 &&
        ((l = e.updateQueue), l !== null && ((l = l.stores), l !== null))
      )
        for (var a = 0; a < l.length; a++) {
          var u = l[a],
            n = u.getSnapshot;
          u = u.value;
          try {
            if (!ce(n(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (((l = e.child), e.subtreeFlags & 16384 && l !== null))
        ((l.return = e), (e = l));
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    }
    return !0;
  }
  function El(t, e, l, a) {
    ((e &= ~kf),
      (e &= ~Wl),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      a && (t.warmLanes |= e),
      (a = t.expirationTimes));
    for (var u = e; 0 < u; ) {
      var n = 31 - fe(u),
        i = 1 << n;
      ((a[n] = -1), (u &= ~i));
    }
    l !== 0 && ar(t, l, e);
  }
  function Bn() {
    return (st & 6) === 0 ? (bu(0), !1) : !0;
  }
  function ec() {
    if (at !== null) {
      if (mt === 0) var t = at.return;
      else ((t = at), (Ze = Gl = null), gf(t), (pa = null), (lu = 0), (t = at));
      for (; t !== null; ) (Os(t.alternate, t), (t = t.return));
      at = null;
    }
  }
  function Da(t, e) {
    var l = t.timeoutHandle;
    (l !== -1 && ((t.timeoutHandle = -1), Hy(l)),
      (l = t.cancelPendingCommit),
      l !== null && ((t.cancelPendingCommit = null), l()),
      (tl = 0),
      ec(),
      (Et = t),
      (at = l = Xe(t.current, null)),
      (nt = e),
      (mt = 0),
      (de = null),
      (gl = !1),
      (Oa = La(t, e)),
      (Wf = !1),
      (_a = he = kf = Wl = pl = Rt = 0),
      (ee = pu = null),
      (Ff = !1),
      (e & 8) !== 0 && (e |= e & 32));
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= e; 0 < a; ) {
        var u = 31 - fe(a),
          n = 1 << u;
        ((e |= t[u]), (a &= ~n));
      }
    return ((Pe = e), en(), l);
  }
  function Ws(t, e) {
    ((P = null),
      (C.H = ou),
      e === ga || e === on
        ? ((e = oo()), (mt = 3))
        : e === uf
          ? ((e = oo()), (mt = 4))
          : (mt =
              e === Nf
                ? 8
                : e !== null &&
                    typeof e == "object" &&
                    typeof e.then == "function"
                  ? 6
                  : 1),
      (de = e),
      at === null && ((Rt = 1), An(t, pe(e, t.current))));
  }
  function ks() {
    var t = oe.current;
    return t === null
      ? !0
      : (nt & 4194048) === nt
        ? Te === null
        : (nt & 62914560) === nt || (nt & 536870912) !== 0
          ? t === Te
          : !1;
  }
  function Fs() {
    var t = C.H;
    return ((C.H = ou), t === null ? ou : t);
  }
  function Is() {
    var t = C.A;
    return ((C.A = dy), t);
  }
  function qn() {
    ((Rt = 4),
      gl || ((nt & 4194048) !== nt && oe.current !== null) || (Oa = !0),
      ((pl & 134217727) === 0 && (Wl & 134217727) === 0) ||
        Et === null ||
        El(Et, nt, he, !1));
  }
  function lc(t, e, l) {
    var a = st;
    st |= 2;
    var u = Fs(),
      n = Is();
    ((Et !== t || nt !== e) && ((Hn = null), Da(t, e)), (e = !1));
    var i = Rt;
    t: do
      try {
        if (mt !== 0 && at !== null) {
          var r = at,
            h = de;
          switch (mt) {
            case 8:
              (ec(), (i = 6));
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              oe.current === null && (e = !0);
              var T = mt;
              if (((mt = 0), (de = null), Ra(t, r, h, T), l && Oa)) {
                i = 0;
                break t;
              }
              break;
            default:
              ((T = mt), (mt = 0), (de = null), Ra(t, r, h, T));
          }
        }
        (yy(), (i = Rt));
        break;
      } catch (M) {
        Ws(t, M);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (Ze = Gl = null),
      (st = a),
      (C.H = u),
      (C.A = n),
      at === null && ((Et = null), (nt = 0), en()),
      i
    );
  }
  function yy() {
    for (; at !== null; ) Ps(at);
  }
  function vy(t, e) {
    var l = st;
    st |= 2;
    var a = Fs(),
      u = Is();
    Et !== t || nt !== e
      ? ((Hn = null), (Nn = ne() + 500), Da(t, e))
      : (Oa = La(t, e));
    t: do
      try {
        if (mt !== 0 && at !== null) {
          e = at;
          var n = de;
          e: switch (mt) {
            case 1:
              ((mt = 0), (de = null), Ra(t, e, n, 1));
              break;
            case 2:
            case 9:
              if (co(n)) {
                ((mt = 0), (de = null), td(e));
                break;
              }
              ((e = function () {
                ((mt !== 2 && mt !== 9) || Et !== t || (mt = 7), Ne(t));
              }),
                n.then(e, e));
              break t;
            case 3:
              mt = 7;
              break t;
            case 4:
              mt = 5;
              break t;
            case 7:
              co(n)
                ? ((mt = 0), (de = null), td(e))
                : ((mt = 0), (de = null), Ra(t, e, n, 7));
              break;
            case 5:
              var i = null;
              switch (at.tag) {
                case 26:
                  i = at.memoizedState;
                case 5:
                case 27:
                  var r = at;
                  if (i ? Ld(i) : r.stateNode.complete) {
                    ((mt = 0), (de = null));
                    var h = r.sibling;
                    if (h !== null) at = h;
                    else {
                      var T = r.return;
                      T !== null ? ((at = T), jn(T)) : (at = null);
                    }
                    break e;
                  }
              }
              ((mt = 0), (de = null), Ra(t, e, n, 5));
              break;
            case 6:
              ((mt = 0), (de = null), Ra(t, e, n, 6));
              break;
            case 8:
              (ec(), (Rt = 6));
              break t;
            default:
              throw Error(c(462));
          }
        }
        gy();
        break;
      } catch (M) {
        Ws(t, M);
      }
    while (!0);
    return (
      (Ze = Gl = null),
      (C.H = a),
      (C.A = u),
      (st = l),
      at !== null ? 0 : ((Et = null), (nt = 0), en(), Rt)
    );
  }
  function gy() {
    for (; at !== null && !Gh(); ) Ps(at);
  }
  function Ps(t) {
    var e = zs(t.alternate, t, Pe);
    ((t.memoizedProps = t.pendingProps), e === null ? jn(t) : (at = e));
  }
  function td(t) {
    var e = t,
      l = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = gs(l, e, e.pendingProps, e.type, void 0, nt);
        break;
      case 11:
        e = gs(l, e, e.pendingProps, e.type.render, e.ref, nt);
        break;
      case 5:
        gf(e);
      default:
        (Os(l, e), (e = at = Fr(e, Pe)), (e = zs(l, e, Pe)));
    }
    ((t.memoizedProps = t.pendingProps), e === null ? jn(t) : (at = e));
  }
  function Ra(t, e, l, a) {
    ((Ze = Gl = null), gf(e), (pa = null), (lu = 0));
    var u = e.return;
    try {
      if (ny(t, u, e, l, nt)) {
        ((Rt = 1), An(t, pe(l, t.current)), (at = null));
        return;
      }
    } catch (n) {
      if (u !== null) throw ((at = u), n);
      ((Rt = 1), An(t, pe(l, t.current)), (at = null));
      return;
    }
    e.flags & 32768
      ? (ft || a === 1
          ? (t = !0)
          : Oa || (nt & 536870912) !== 0
            ? (t = !1)
            : ((gl = t = !0),
              (a === 2 || a === 9 || a === 3 || a === 6) &&
                ((a = oe.current),
                a !== null && a.tag === 13 && (a.flags |= 16384))),
        ed(e, t))
      : jn(e);
  }
  function jn(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        ed(e, gl);
        return;
      }
      t = e.return;
      var l = cy(e.alternate, e, Pe);
      if (l !== null) {
        at = l;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        at = e;
        return;
      }
      at = e = t;
    } while (e !== null);
    Rt === 0 && (Rt = 5);
  }
  function ed(t, e) {
    do {
      var l = ry(t.alternate, t);
      if (l !== null) {
        ((l.flags &= 32767), (at = l));
        return;
      }
      if (
        ((l = t.return),
        l !== null &&
          ((l.flags |= 32768), (l.subtreeFlags = 0), (l.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        at = t;
        return;
      }
      at = t = l;
    } while (t !== null);
    ((Rt = 6), (at = null));
  }
  function ld(t, e, l, a, u, n, i, r, h) {
    t.cancelPendingCommit = null;
    do Yn();
    while (Yt !== 0);
    if ((st & 6) !== 0) throw Error(c(327));
    if (e !== null) {
      if (e === t.current) throw Error(c(177));
      if (
        ((n = e.lanes | e.childLanes),
        (n |= Zi),
        kh(t, l, n, i, r, h),
        t === Et && ((at = Et = null), (nt = 0)),
        (Ma = e),
        (bl = t),
        (tl = l),
        (If = n),
        (Pf = u),
        (ws = a),
        (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            Ey(Lu, function () {
              return (fd(), null);
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (a = (e.flags & 13878) !== 0),
        (e.subtreeFlags & 13878) !== 0 || a)
      ) {
        ((a = C.T), (C.T = null), (u = j.p), (j.p = 2), (i = st), (st |= 4));
        try {
          oy(t, e, l);
        } finally {
          ((st = i), (j.p = u), (C.T = a));
        }
      }
      ((Yt = 1), ad(), ud(), nd());
    }
  }
  function ad() {
    if (Yt === 1) {
      Yt = 0;
      var t = bl,
        e = Ma,
        l = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || l) {
        ((l = C.T), (C.T = null));
        var a = j.p;
        j.p = 2;
        var u = st;
        st |= 4;
        try {
          js(e, t);
          var n = mc,
            i = Qr(t.containerInfo),
            r = n.focusedElem,
            h = n.selectionRange;
          if (
            i !== r &&
            r &&
            r.ownerDocument &&
            Xr(r.ownerDocument.documentElement, r)
          ) {
            if (h !== null && Yi(r)) {
              var T = h.start,
                M = h.end;
              if ((M === void 0 && (M = T), "selectionStart" in r))
                ((r.selectionStart = T),
                  (r.selectionEnd = Math.min(M, r.value.length)));
              else {
                var x = r.ownerDocument || document,
                  z = (x && x.defaultView) || window;
                if (z.getSelection) {
                  var A = z.getSelection(),
                    Q = r.textContent.length,
                    J = Math.min(h.start, Q),
                    St = h.end === void 0 ? J : Math.min(h.end, Q);
                  !A.extend && J > St && ((i = St), (St = J), (J = i));
                  var S = Gr(r, J),
                    v = Gr(r, St);
                  if (
                    S &&
                    v &&
                    (A.rangeCount !== 1 ||
                      A.anchorNode !== S.node ||
                      A.anchorOffset !== S.offset ||
                      A.focusNode !== v.node ||
                      A.focusOffset !== v.offset)
                  ) {
                    var E = x.createRange();
                    (E.setStart(S.node, S.offset),
                      A.removeAllRanges(),
                      J > St
                        ? (A.addRange(E), A.extend(v.node, v.offset))
                        : (E.setEnd(v.node, v.offset), A.addRange(E)));
                  }
                }
              }
            }
            for (x = [], A = r; (A = A.parentNode); )
              A.nodeType === 1 &&
                x.push({ element: A, left: A.scrollLeft, top: A.scrollTop });
            for (
              typeof r.focus == "function" && r.focus(), r = 0;
              r < x.length;
              r++
            ) {
              var U = x[r];
              ((U.element.scrollLeft = U.left), (U.element.scrollTop = U.top));
            }
          }
          ((kn = !!hc), (mc = hc = null));
        } finally {
          ((st = u), (j.p = a), (C.T = l));
        }
      }
      ((t.current = e), (Yt = 2));
    }
  }
  function ud() {
    if (Yt === 2) {
      Yt = 0;
      var t = bl,
        e = Ma,
        l = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || l) {
        ((l = C.T), (C.T = null));
        var a = j.p;
        j.p = 2;
        var u = st;
        st |= 4;
        try {
          xs(t, e.alternate, e);
        } finally {
          ((st = u), (j.p = a), (C.T = l));
        }
      }
      Yt = 3;
    }
  }
  function nd() {
    if (Yt === 4 || Yt === 3) {
      ((Yt = 0), Xh());
      var t = bl,
        e = Ma,
        l = tl,
        a = ws;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
        ? (Yt = 5)
        : ((Yt = 0), (Ma = bl = null), id(t, t.pendingLanes));
      var u = t.pendingLanes;
      if (
        (u === 0 && (Sl = null),
        Si(l),
        (e = e.stateNode),
        ie && typeof ie.onCommitFiberRoot == "function")
      )
        try {
          ie.onCommitFiberRoot(Ya, e, void 0, (e.current.flags & 128) === 128);
        } catch {}
      if (a !== null) {
        ((e = C.T), (u = j.p), (j.p = 2), (C.T = null));
        try {
          for (var n = t.onRecoverableError, i = 0; i < a.length; i++) {
            var r = a[i];
            n(r.value, { componentStack: r.stack });
          }
        } finally {
          ((C.T = e), (j.p = u));
        }
      }
      ((tl & 3) !== 0 && Yn(),
        Ne(t),
        (u = t.pendingLanes),
        (l & 261930) !== 0 && (u & 42) !== 0
          ? t === tc
            ? Su++
            : ((Su = 0), (tc = t))
          : (Su = 0),
        bu(0));
    }
  }
  function id(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), tu(e)));
  }
  function Yn() {
    return (ad(), ud(), nd(), fd());
  }
  function fd() {
    if (Yt !== 5) return !1;
    var t = bl,
      e = If;
    If = 0;
    var l = Si(tl),
      a = C.T,
      u = j.p;
    try {
      ((j.p = 32 > l ? 32 : l), (C.T = null), (l = Pf), (Pf = null));
      var n = bl,
        i = tl;
      if (((Yt = 0), (Ma = bl = null), (tl = 0), (st & 6) !== 0))
        throw Error(c(331));
      var r = st;
      if (
        ((st |= 4),
        Qs(n.current),
        Ls(n, n.current, i, l),
        (st = r),
        bu(0, !1),
        ie && typeof ie.onPostCommitFiberRoot == "function")
      )
        try {
          ie.onPostCommitFiberRoot(Ya, n);
        } catch {}
      return !0;
    } finally {
      ((j.p = u), (C.T = a), id(t, e));
    }
  }
  function cd(t, e, l) {
    ((e = pe(l, e)),
      (e = xf(t.stateNode, e, 2)),
      (t = hl(t, e, 2)),
      t !== null && (Ga(t, 2), Ne(t)));
  }
  function yt(t, e, l) {
    if (t.tag === 3) cd(t, t, l);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          cd(e, t, l);
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" &&
              (Sl === null || !Sl.has(a)))
          ) {
            ((t = pe(l, t)),
              (l = rs(2)),
              (a = hl(e, l, 2)),
              a !== null && (os(l, a, e, t), Ga(a, 2), Ne(a)));
            break;
          }
        }
        e = e.return;
      }
  }
  function ac(t, e, l) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new hy();
      var u = new Set();
      a.set(e, u);
    } else ((u = a.get(e)), u === void 0 && ((u = new Set()), a.set(e, u)));
    u.has(l) ||
      ((Wf = !0), u.add(l), (t = py.bind(null, t, e, l)), e.then(t, t));
  }
  function py(t, e, l) {
    var a = t.pingCache;
    (a !== null && a.delete(e),
      (t.pingedLanes |= t.suspendedLanes & l),
      (t.warmLanes &= ~l),
      Et === t &&
        (nt & l) === l &&
        (Rt === 4 || (Rt === 3 && (nt & 62914560) === nt && 300 > ne() - xn)
          ? (st & 2) === 0 && Da(t, 0)
          : (kf |= l),
        _a === nt && (_a = 0)),
      Ne(t));
  }
  function rd(t, e) {
    (e === 0 && (e = lr()), (t = jl(t, e)), t !== null && (Ga(t, e), Ne(t)));
  }
  function Sy(t) {
    var e = t.memoizedState,
      l = 0;
    (e !== null && (l = e.retryLane), rd(t, l));
  }
  function by(t, e) {
    var l = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode,
          u = t.memoizedState;
        u !== null && (l = u.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(c(314));
    }
    (a !== null && a.delete(e), rd(t, l));
  }
  function Ey(t, e) {
    return yi(t, e);
  }
  var Ln = null,
    Ca = null,
    uc = !1,
    Gn = !1,
    nc = !1,
    Tl = 0;
  function Ne(t) {
    (t !== Ca &&
      t.next === null &&
      (Ca === null ? (Ln = Ca = t) : (Ca = Ca.next = t)),
      (Gn = !0),
      uc || ((uc = !0), zy()));
  }
  function bu(t, e) {
    if (!nc && Gn) {
      nc = !0;
      do
        for (var l = !1, a = Ln; a !== null; ) {
          if (t !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var n = 0;
            else {
              var i = a.suspendedLanes,
                r = a.pingedLanes;
              ((n = (1 << (31 - fe(42 | t) + 1)) - 1),
                (n &= u & ~(i & ~r)),
                (n = n & 201326741 ? (n & 201326741) | 1 : n ? n | 2 : 0));
            }
            n !== 0 && ((l = !0), hd(a, n));
          } else
            ((n = nt),
              (n = Zu(
                a,
                a === Et ? n : 0,
                a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
              )),
              (n & 3) === 0 || La(a, n) || ((l = !0), hd(a, n)));
          a = a.next;
        }
      while (l);
      nc = !1;
    }
  }
  function Ty() {
    od();
  }
  function od() {
    Gn = uc = !1;
    var t = 0;
    Tl !== 0 && Ny() && (t = Tl);
    for (var e = ne(), l = null, a = Ln; a !== null; ) {
      var u = a.next,
        n = sd(a, e);
      (n === 0
        ? ((a.next = null),
          l === null ? (Ln = u) : (l.next = u),
          u === null && (Ca = l))
        : ((l = a), (t !== 0 || (n & 3) !== 0) && (Gn = !0)),
        (a = u));
    }
    ((Yt !== 0 && Yt !== 5) || bu(t), Tl !== 0 && (Tl = 0));
  }
  function sd(t, e) {
    for (
      var l = t.suspendedLanes,
        a = t.pingedLanes,
        u = t.expirationTimes,
        n = t.pendingLanes & -62914561;
      0 < n;
    ) {
      var i = 31 - fe(n),
        r = 1 << i,
        h = u[i];
      (h === -1
        ? ((r & l) === 0 || (r & a) !== 0) && (u[i] = Wh(r, e))
        : h <= e && (t.expiredLanes |= r),
        (n &= ~r));
    }
    if (
      ((e = Et),
      (l = nt),
      (l = Zu(
        t,
        t === e ? l : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      (a = t.callbackNode),
      l === 0 ||
        (t === e && (mt === 2 || mt === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        a !== null && a !== null && vi(a),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((l & 3) === 0 || La(t, l)) {
      if (((e = l & -l), e === t.callbackPriority)) return e;
      switch ((a !== null && vi(a), Si(l))) {
        case 2:
        case 8:
          l = tr;
          break;
        case 32:
          l = Lu;
          break;
        case 268435456:
          l = er;
          break;
        default:
          l = Lu;
      }
      return (
        (a = dd.bind(null, t)),
        (l = yi(l, a)),
        (t.callbackPriority = e),
        (t.callbackNode = l),
        e
      );
    }
    return (
      a !== null && a !== null && vi(a),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function dd(t, e) {
    if (Yt !== 0 && Yt !== 5)
      return ((t.callbackNode = null), (t.callbackPriority = 0), null);
    var l = t.callbackNode;
    if (Yn() && t.callbackNode !== l) return null;
    var a = nt;
    return (
      (a = Zu(
        t,
        t === Et ? a : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1,
      )),
      a === 0
        ? null
        : (Js(t, a, e),
          sd(t, ne()),
          t.callbackNode != null && t.callbackNode === l
            ? dd.bind(null, t)
            : null)
    );
  }
  function hd(t, e) {
    if (Yn()) return null;
    Js(t, e, !0);
  }
  function zy() {
    By(function () {
      (st & 6) !== 0 ? yi(Pc, Ty) : od();
    });
  }
  function ic() {
    if (Tl === 0) {
      var t = ya;
      (t === 0 && ((t = Gu), (Gu <<= 1), (Gu & 261888) === 0 && (Gu = 256)),
        (Tl = t));
    }
    return Tl;
  }
  function md(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : Ju("" + t);
  }
  function yd(t, e) {
    var l = e.ownerDocument.createElement("input");
    return (
      (l.name = e.name),
      (l.value = e.value),
      t.id && l.setAttribute("form", t.id),
      e.parentNode.insertBefore(l, e),
      (t = new FormData(t)),
      l.parentNode.removeChild(l),
      t
    );
  }
  function Ay(t, e, l, a, u) {
    if (e === "submit" && l && l.stateNode === u) {
      var n = md((u[kt] || null).action),
        i = a.submitter;
      i &&
        ((e = (e = i[kt] || null)
          ? md(e.formAction)
          : i.getAttribute("formAction")),
        e !== null && ((n = e), (i = null)));
      var r = new Fu("action", "action", null, a, u);
      t.push({
        event: r,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (a.defaultPrevented) {
                if (Tl !== 0) {
                  var h = i ? yd(u, i) : new FormData(u);
                  _f(
                    l,
                    { pending: !0, data: h, method: u.method, action: n },
                    null,
                    h,
                  );
                }
              } else
                typeof n == "function" &&
                  (r.preventDefault(),
                  (h = i ? yd(u, i) : new FormData(u)),
                  _f(
                    l,
                    { pending: !0, data: h, method: u.method, action: n },
                    n,
                    h,
                  ));
            },
            currentTarget: u,
          },
        ],
      });
    }
  }
  for (var fc = 0; fc < Qi.length; fc++) {
    var cc = Qi[fc],
      Oy = cc.toLowerCase(),
      _y = cc[0].toUpperCase() + cc.slice(1);
    _e(Oy, "on" + _y);
  }
  (_e(wr, "onAnimationEnd"),
    _e(Kr, "onAnimationIteration"),
    _e(Jr, "onAnimationStart"),
    _e("dblclick", "onDoubleClick"),
    _e("focusin", "onFocus"),
    _e("focusout", "onBlur"),
    _e(Qm, "onTransitionRun"),
    _e(Zm, "onTransitionStart"),
    _e(Vm, "onTransitionCancel"),
    _e($r, "onTransitionEnd"),
    ea("onMouseEnter", ["mouseout", "mouseover"]),
    ea("onMouseLeave", ["mouseout", "mouseover"]),
    ea("onPointerEnter", ["pointerout", "pointerover"]),
    ea("onPointerLeave", ["pointerout", "pointerover"]),
    Nl(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    Nl(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    Nl("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Nl(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    Nl(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    Nl(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Eu =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    My = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat(Eu),
    );
  function vd(t, e) {
    e = (e & 4) !== 0;
    for (var l = 0; l < t.length; l++) {
      var a = t[l],
        u = a.event;
      a = a.listeners;
      t: {
        var n = void 0;
        if (e)
          for (var i = a.length - 1; 0 <= i; i--) {
            var r = a[i],
              h = r.instance,
              T = r.currentTarget;
            if (((r = r.listener), h !== n && u.isPropagationStopped()))
              break t;
            ((n = r), (u.currentTarget = T));
            try {
              n(u);
            } catch (M) {
              tn(M);
            }
            ((u.currentTarget = null), (n = h));
          }
        else
          for (i = 0; i < a.length; i++) {
            if (
              ((r = a[i]),
              (h = r.instance),
              (T = r.currentTarget),
              (r = r.listener),
              h !== n && u.isPropagationStopped())
            )
              break t;
            ((n = r), (u.currentTarget = T));
            try {
              n(u);
            } catch (M) {
              tn(M);
            }
            ((u.currentTarget = null), (n = h));
          }
      }
    }
  }
  function ut(t, e) {
    var l = e[bi];
    l === void 0 && (l = e[bi] = new Set());
    var a = t + "__bubble";
    l.has(a) || (gd(e, t, 2, !1), l.add(a));
  }
  function rc(t, e, l) {
    var a = 0;
    (e && (a |= 4), gd(l, t, a, e));
  }
  var Xn = "_reactListening" + Math.random().toString(36).slice(2);
  function oc(t) {
    if (!t[Xn]) {
      ((t[Xn] = !0),
        rr.forEach(function (l) {
          l !== "selectionchange" && (My.has(l) || rc(l, !1, t), rc(l, !0, t));
        }));
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Xn] || ((e[Xn] = !0), rc("selectionchange", !1, e));
    }
  }
  function gd(t, e, l, a) {
    switch (Kd(e)) {
      case 2:
        var u = ev;
        break;
      case 8:
        u = lv;
        break;
      default:
        u = Oc;
    }
    ((l = u.bind(null, e, l, t)),
      (u = void 0),
      !Ri ||
        (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
        (u = !0),
      a
        ? u !== void 0
          ? t.addEventListener(e, l, { capture: !0, passive: u })
          : t.addEventListener(e, l, !0)
        : u !== void 0
          ? t.addEventListener(e, l, { passive: u })
          : t.addEventListener(e, l, !1));
  }
  function sc(t, e, l, a, u) {
    var n = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (;;) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var r = a.stateNode.containerInfo;
          if (r === u) break;
          if (i === 4)
            for (i = a.return; i !== null; ) {
              var h = i.tag;
              if ((h === 3 || h === 4) && i.stateNode.containerInfo === u)
                return;
              i = i.return;
            }
          for (; r !== null; ) {
            if (((i = Il(r)), i === null)) return;
            if (((h = i.tag), h === 5 || h === 6 || h === 26 || h === 27)) {
              a = n = i;
              continue t;
            }
            r = r.parentNode;
          }
        }
        a = a.return;
      }
    Er(function () {
      var T = n,
        M = Mi(l),
        x = [];
      t: {
        var z = Wr.get(t);
        if (z !== void 0) {
          var A = Fu,
            Q = t;
          switch (t) {
            case "keypress":
              if (Wu(l) === 0) break t;
            case "keydown":
            case "keyup":
              A = bm;
              break;
            case "focusin":
              ((Q = "focus"), (A = Ni));
              break;
            case "focusout":
              ((Q = "blur"), (A = Ni));
              break;
            case "beforeblur":
            case "afterblur":
              A = Ni;
              break;
            case "click":
              if (l.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              A = Ar;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              A = cm;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              A = zm;
              break;
            case wr:
            case Kr:
            case Jr:
              A = sm;
              break;
            case $r:
              A = Om;
              break;
            case "scroll":
            case "scrollend":
              A = im;
              break;
            case "wheel":
              A = Mm;
              break;
            case "copy":
            case "cut":
            case "paste":
              A = hm;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              A = _r;
              break;
            case "toggle":
            case "beforetoggle":
              A = Rm;
          }
          var J = (e & 4) !== 0,
            St = !J && (t === "scroll" || t === "scrollend"),
            S = J ? (z !== null ? z + "Capture" : null) : z;
          J = [];
          for (var v = T, E; v !== null; ) {
            var U = v;
            if (
              ((E = U.stateNode),
              (U = U.tag),
              (U !== 5 && U !== 26 && U !== 27) ||
                E === null ||
                S === null ||
                ((U = Za(v, S)), U != null && J.push(Tu(v, U, E))),
              St)
            )
              break;
            v = v.return;
          }
          0 < J.length &&
            ((z = new A(z, Q, null, l, M)), x.push({ event: z, listeners: J }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((z = t === "mouseover" || t === "pointerover"),
            (A = t === "mouseout" || t === "pointerout"),
            z &&
              l !== _i &&
              (Q = l.relatedTarget || l.fromElement) &&
              (Il(Q) || Q[Fl]))
          )
            break t;
          if (
            (A || z) &&
            ((z =
              M.window === M
                ? M
                : (z = M.ownerDocument)
                  ? z.defaultView || z.parentWindow
                  : window),
            A
              ? ((Q = l.relatedTarget || l.toElement),
                (A = T),
                (Q = Q ? Il(Q) : null),
                Q !== null &&
                  ((St = y(Q)),
                  (J = Q.tag),
                  Q !== St || (J !== 5 && J !== 27 && J !== 6)) &&
                  (Q = null))
              : ((A = null), (Q = T)),
            A !== Q)
          ) {
            if (
              ((J = Ar),
              (U = "onMouseLeave"),
              (S = "onMouseEnter"),
              (v = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((J = _r),
                (U = "onPointerLeave"),
                (S = "onPointerEnter"),
                (v = "pointer")),
              (St = A == null ? z : Qa(A)),
              (E = Q == null ? z : Qa(Q)),
              (z = new J(U, v + "leave", A, l, M)),
              (z.target = St),
              (z.relatedTarget = E),
              (U = null),
              Il(M) === T &&
                ((J = new J(S, v + "enter", Q, l, M)),
                (J.target = E),
                (J.relatedTarget = St),
                (U = J)),
              (St = U),
              A && Q)
            )
              e: {
                for (J = Dy, S = A, v = Q, E = 0, U = S; U; U = J(U)) E++;
                U = 0;
                for (var K = v; K; K = J(K)) U++;
                for (; 0 < E - U; ) ((S = J(S)), E--);
                for (; 0 < U - E; ) ((v = J(v)), U--);
                for (; E--; ) {
                  if (S === v || (v !== null && S === v.alternate)) {
                    J = S;
                    break e;
                  }
                  ((S = J(S)), (v = J(v)));
                }
                J = null;
              }
            else J = null;
            (A !== null && pd(x, z, A, J, !1),
              Q !== null && St !== null && pd(x, St, Q, J, !0));
          }
        }
        t: {
          if (
            ((z = T ? Qa(T) : window),
            (A = z.nodeName && z.nodeName.toLowerCase()),
            A === "select" || (A === "input" && z.type === "file"))
          )
            var rt = Hr;
          else if (xr(z))
            if (Br) rt = Lm;
            else {
              rt = jm;
              var V = qm;
            }
          else
            ((A = z.nodeName),
              !A ||
              A.toLowerCase() !== "input" ||
              (z.type !== "checkbox" && z.type !== "radio")
                ? T && Oi(T.elementType) && (rt = Hr)
                : (rt = Ym));
          if (rt && (rt = rt(t, T))) {
            Nr(x, rt, l, M);
            break t;
          }
          (V && V(t, z, T),
            t === "focusout" &&
              T &&
              z.type === "number" &&
              T.memoizedProps.value != null &&
              Ai(z, "number", z.value));
        }
        switch (((V = T ? Qa(T) : window), t)) {
          case "focusin":
            (xr(V) || V.contentEditable === "true") &&
              ((fa = V), (Li = T), (Fa = null));
            break;
          case "focusout":
            Fa = Li = fa = null;
            break;
          case "mousedown":
            Gi = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Gi = !1), Zr(x, l, M));
            break;
          case "selectionchange":
            if (Xm) break;
          case "keydown":
          case "keyup":
            Zr(x, l, M);
        }
        var tt;
        if (Bi)
          t: {
            switch (t) {
              case "compositionstart":
                var it = "onCompositionStart";
                break t;
              case "compositionend":
                it = "onCompositionEnd";
                break t;
              case "compositionupdate":
                it = "onCompositionUpdate";
                break t;
            }
            it = void 0;
          }
        else
          ia
            ? Cr(t, l) && (it = "onCompositionEnd")
            : t === "keydown" &&
              l.keyCode === 229 &&
              (it = "onCompositionStart");
        (it &&
          (Mr &&
            l.locale !== "ko" &&
            (ia || it !== "onCompositionStart"
              ? it === "onCompositionEnd" && ia && (tt = Tr())
              : ((il = M),
                (Ci = "value" in il ? il.value : il.textContent),
                (ia = !0))),
          (V = Qn(T, it)),
          0 < V.length &&
            ((it = new Or(it, t, null, l, M)),
            x.push({ event: it, listeners: V }),
            tt
              ? (it.data = tt)
              : ((tt = Ur(l)), tt !== null && (it.data = tt)))),
          (tt = Um ? xm(t, l) : Nm(t, l)) &&
            ((it = Qn(T, "onBeforeInput")),
            0 < it.length &&
              ((V = new Or("onBeforeInput", "beforeinput", null, l, M)),
              x.push({ event: V, listeners: it }),
              (V.data = tt))),
          Ay(x, t, T, l, M));
      }
      vd(x, e);
    });
  }
  function Tu(t, e, l) {
    return { instance: t, listener: e, currentTarget: l };
  }
  function Qn(t, e) {
    for (var l = e + "Capture", a = []; t !== null; ) {
      var u = t,
        n = u.stateNode;
      if (
        ((u = u.tag),
        (u !== 5 && u !== 26 && u !== 27) ||
          n === null ||
          ((u = Za(t, l)),
          u != null && a.unshift(Tu(t, u, n)),
          (u = Za(t, e)),
          u != null && a.push(Tu(t, u, n))),
        t.tag === 3)
      )
        return a;
      t = t.return;
    }
    return [];
  }
  function Dy(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function pd(t, e, l, a, u) {
    for (var n = e._reactName, i = []; l !== null && l !== a; ) {
      var r = l,
        h = r.alternate,
        T = r.stateNode;
      if (((r = r.tag), h !== null && h === a)) break;
      ((r !== 5 && r !== 26 && r !== 27) ||
        T === null ||
        ((h = T),
        u
          ? ((T = Za(l, n)), T != null && i.unshift(Tu(l, T, h)))
          : u || ((T = Za(l, n)), T != null && i.push(Tu(l, T, h)))),
        (l = l.return));
    }
    i.length !== 0 && t.push({ event: e, listeners: i });
  }
  var Ry = /\r\n?/g,
    Cy = /\u0000|\uFFFD/g;
  function Sd(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        Ry,
        `
`,
      )
      .replace(Cy, "");
  }
  function bd(t, e) {
    return ((e = Sd(e)), Sd(t) === e);
  }
  function pt(t, e, l, a, u, n) {
    switch (l) {
      case "children":
        typeof a == "string"
          ? e === "body" || (e === "textarea" && a === "") || aa(t, a)
          : (typeof a == "number" || typeof a == "bigint") &&
            e !== "body" &&
            aa(t, "" + a);
        break;
      case "className":
        wu(t, "class", a);
        break;
      case "tabIndex":
        wu(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        wu(t, l, a);
        break;
      case "style":
        Sr(t, a, n);
        break;
      case "data":
        if (e !== "object") {
          wu(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || l !== "href")) {
          t.removeAttribute(l);
          break;
        }
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          typeof a == "boolean"
        ) {
          t.removeAttribute(l);
          break;
        }
        ((a = Ju("" + a)), t.setAttribute(l, a));
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof n == "function" &&
            (l === "formAction"
              ? (e !== "input" && pt(t, e, "name", u.name, u, null),
                pt(t, e, "formEncType", u.formEncType, u, null),
                pt(t, e, "formMethod", u.formMethod, u, null),
                pt(t, e, "formTarget", u.formTarget, u, null))
              : (pt(t, e, "encType", u.encType, u, null),
                pt(t, e, "method", u.method, u, null),
                pt(t, e, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(l);
          break;
        }
        ((a = Ju("" + a)), t.setAttribute(l, a));
        break;
      case "onClick":
        a != null && (t.onclick = Le);
        break;
      case "onScroll":
        a != null && ut("scroll", t);
        break;
      case "onScrollEnd":
        a != null && ut("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(c(61));
          if (((l = a.__html), l != null)) {
            if (u.children != null) throw Error(c(60));
            t.innerHTML = l;
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "boolean" ||
          typeof a == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        ((l = Ju("" + a)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", l));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol"
          ? t.setAttribute(l, "" + a)
          : t.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol"
          ? t.setAttribute(l, "")
          : t.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0
          ? t.setAttribute(l, "")
          : a !== !1 &&
              a != null &&
              typeof a != "function" &&
              typeof a != "symbol"
            ? t.setAttribute(l, a)
            : t.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null &&
        typeof a != "function" &&
        typeof a != "symbol" &&
        !isNaN(a) &&
        1 <= a
          ? t.setAttribute(l, a)
          : t.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a)
          ? t.removeAttribute(l)
          : t.setAttribute(l, a);
        break;
      case "popover":
        (ut("beforetoggle", t), ut("toggle", t), Vu(t, "popover", a));
        break;
      case "xlinkActuate":
        Ye(t, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
        break;
      case "xlinkArcrole":
        Ye(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
        break;
      case "xlinkRole":
        Ye(t, "http://www.w3.org/1999/xlink", "xlink:role", a);
        break;
      case "xlinkShow":
        Ye(t, "http://www.w3.org/1999/xlink", "xlink:show", a);
        break;
      case "xlinkTitle":
        Ye(t, "http://www.w3.org/1999/xlink", "xlink:title", a);
        break;
      case "xlinkType":
        Ye(t, "http://www.w3.org/1999/xlink", "xlink:type", a);
        break;
      case "xmlBase":
        Ye(t, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
        break;
      case "xmlLang":
        Ye(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
        break;
      case "xmlSpace":
        Ye(t, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
        break;
      case "is":
        Vu(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < l.length) ||
          (l[0] !== "o" && l[0] !== "O") ||
          (l[1] !== "n" && l[1] !== "N")) &&
          ((l = um.get(l) || l), Vu(t, l, a));
    }
  }
  function dc(t, e, l, a, u, n) {
    switch (l) {
      case "style":
        Sr(t, a, n);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(c(61));
          if (((l = a.__html), l != null)) {
            if (u.children != null) throw Error(c(60));
            t.innerHTML = l;
          }
        }
        break;
      case "children":
        typeof a == "string"
          ? aa(t, a)
          : (typeof a == "number" || typeof a == "bigint") && aa(t, "" + a);
        break;
      case "onScroll":
        a != null && ut("scroll", t);
        break;
      case "onScrollEnd":
        a != null && ut("scrollend", t);
        break;
      case "onClick":
        a != null && (t.onclick = Le);
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        if (!or.hasOwnProperty(l))
          t: {
            if (
              l[0] === "o" &&
              l[1] === "n" &&
              ((u = l.endsWith("Capture")),
              (e = l.slice(2, u ? l.length - 7 : void 0)),
              (n = t[kt] || null),
              (n = n != null ? n[l] : null),
              typeof n == "function" && t.removeEventListener(e, n, u),
              typeof a == "function")
            ) {
              (typeof n != "function" &&
                n !== null &&
                (l in t
                  ? (t[l] = null)
                  : t.hasAttribute(l) && t.removeAttribute(l)),
                t.addEventListener(e, a, u));
              break t;
            }
            l in t
              ? (t[l] = a)
              : a === !0
                ? t.setAttribute(l, "")
                : Vu(t, l, a);
          }
    }
  }
  function wt(t, e, l) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (ut("error", t), ut("load", t));
        var a = !1,
          u = !1,
          n;
        for (n in l)
          if (l.hasOwnProperty(n)) {
            var i = l[n];
            if (i != null)
              switch (n) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(c(137, e));
                default:
                  pt(t, e, n, i, l, null);
              }
          }
        (u && pt(t, e, "srcSet", l.srcSet, l, null),
          a && pt(t, e, "src", l.src, l, null));
        return;
      case "input":
        ut("invalid", t);
        var r = (n = i = u = null),
          h = null,
          T = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var M = l[a];
            if (M != null)
              switch (a) {
                case "name":
                  u = M;
                  break;
                case "type":
                  i = M;
                  break;
                case "checked":
                  h = M;
                  break;
                case "defaultChecked":
                  T = M;
                  break;
                case "value":
                  n = M;
                  break;
                case "defaultValue":
                  r = M;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (M != null) throw Error(c(137, e));
                  break;
                default:
                  pt(t, e, a, M, l, null);
              }
          }
        yr(t, n, r, h, T, i, u, !1);
        return;
      case "select":
        (ut("invalid", t), (a = i = n = null));
        for (u in l)
          if (l.hasOwnProperty(u) && ((r = l[u]), r != null))
            switch (u) {
              case "value":
                n = r;
                break;
              case "defaultValue":
                i = r;
                break;
              case "multiple":
                a = r;
              default:
                pt(t, e, u, r, l, null);
            }
        ((e = n),
          (l = i),
          (t.multiple = !!a),
          e != null ? la(t, !!a, e, !1) : l != null && la(t, !!a, l, !0));
        return;
      case "textarea":
        (ut("invalid", t), (n = u = a = null));
        for (i in l)
          if (l.hasOwnProperty(i) && ((r = l[i]), r != null))
            switch (i) {
              case "value":
                a = r;
                break;
              case "defaultValue":
                u = r;
                break;
              case "children":
                n = r;
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(c(91));
                break;
              default:
                pt(t, e, i, r, l, null);
            }
        gr(t, a, u, n);
        return;
      case "option":
        for (h in l)
          if (l.hasOwnProperty(h) && ((a = l[h]), a != null))
            switch (h) {
              case "selected":
                t.selected =
                  a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                pt(t, e, h, a, l, null);
            }
        return;
      case "dialog":
        (ut("beforetoggle", t),
          ut("toggle", t),
          ut("cancel", t),
          ut("close", t));
        break;
      case "iframe":
      case "object":
        ut("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Eu.length; a++) ut(Eu[a], t);
        break;
      case "image":
        (ut("error", t), ut("load", t));
        break;
      case "details":
        ut("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        (ut("error", t), ut("load", t));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (T in l)
          if (l.hasOwnProperty(T) && ((a = l[T]), a != null))
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, e));
              default:
                pt(t, e, T, a, l, null);
            }
        return;
      default:
        if (Oi(e)) {
          for (M in l)
            l.hasOwnProperty(M) &&
              ((a = l[M]), a !== void 0 && dc(t, e, M, a, l, void 0));
          return;
        }
    }
    for (r in l)
      l.hasOwnProperty(r) && ((a = l[r]), a != null && pt(t, e, r, a, l, null));
  }
  function Uy(t, e, l, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null,
          n = null,
          i = null,
          r = null,
          h = null,
          T = null,
          M = null;
        for (A in l) {
          var x = l[A];
          if (l.hasOwnProperty(A) && x != null)
            switch (A) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                h = x;
              default:
                a.hasOwnProperty(A) || pt(t, e, A, null, a, x);
            }
        }
        for (var z in a) {
          var A = a[z];
          if (((x = l[z]), a.hasOwnProperty(z) && (A != null || x != null)))
            switch (z) {
              case "type":
                n = A;
                break;
              case "name":
                u = A;
                break;
              case "checked":
                T = A;
                break;
              case "defaultChecked":
                M = A;
                break;
              case "value":
                i = A;
                break;
              case "defaultValue":
                r = A;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (A != null) throw Error(c(137, e));
                break;
              default:
                A !== x && pt(t, e, z, A, a, x);
            }
        }
        zi(t, i, r, h, T, M, n, u);
        return;
      case "select":
        A = i = r = z = null;
        for (n in l)
          if (((h = l[n]), l.hasOwnProperty(n) && h != null))
            switch (n) {
              case "value":
                break;
              case "multiple":
                A = h;
              default:
                a.hasOwnProperty(n) || pt(t, e, n, null, a, h);
            }
        for (u in a)
          if (
            ((n = a[u]),
            (h = l[u]),
            a.hasOwnProperty(u) && (n != null || h != null))
          )
            switch (u) {
              case "value":
                z = n;
                break;
              case "defaultValue":
                r = n;
                break;
              case "multiple":
                i = n;
              default:
                n !== h && pt(t, e, u, n, a, h);
            }
        ((e = r),
          (l = i),
          (a = A),
          z != null
            ? la(t, !!l, z, !1)
            : !!a != !!l &&
              (e != null ? la(t, !!l, e, !0) : la(t, !!l, l ? [] : "", !1)));
        return;
      case "textarea":
        A = z = null;
        for (r in l)
          if (
            ((u = l[r]),
            l.hasOwnProperty(r) && u != null && !a.hasOwnProperty(r))
          )
            switch (r) {
              case "value":
                break;
              case "children":
                break;
              default:
                pt(t, e, r, null, a, u);
            }
        for (i in a)
          if (
            ((u = a[i]),
            (n = l[i]),
            a.hasOwnProperty(i) && (u != null || n != null))
          )
            switch (i) {
              case "value":
                z = u;
                break;
              case "defaultValue":
                A = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(c(91));
                break;
              default:
                u !== n && pt(t, e, i, u, a, n);
            }
        vr(t, z, A);
        return;
      case "option":
        for (var Q in l)
          if (
            ((z = l[Q]),
            l.hasOwnProperty(Q) && z != null && !a.hasOwnProperty(Q))
          )
            switch (Q) {
              case "selected":
                t.selected = !1;
                break;
              default:
                pt(t, e, Q, null, a, z);
            }
        for (h in a)
          if (
            ((z = a[h]),
            (A = l[h]),
            a.hasOwnProperty(h) && z !== A && (z != null || A != null))
          )
            switch (h) {
              case "selected":
                t.selected =
                  z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                pt(t, e, h, z, a, A);
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var J in l)
          ((z = l[J]),
            l.hasOwnProperty(J) &&
              z != null &&
              !a.hasOwnProperty(J) &&
              pt(t, e, J, null, a, z));
        for (T in a)
          if (
            ((z = a[T]),
            (A = l[T]),
            a.hasOwnProperty(T) && z !== A && (z != null || A != null))
          )
            switch (T) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null) throw Error(c(137, e));
                break;
              default:
                pt(t, e, T, z, a, A);
            }
        return;
      default:
        if (Oi(e)) {
          for (var St in l)
            ((z = l[St]),
              l.hasOwnProperty(St) &&
                z !== void 0 &&
                !a.hasOwnProperty(St) &&
                dc(t, e, St, void 0, a, z));
          for (M in a)
            ((z = a[M]),
              (A = l[M]),
              !a.hasOwnProperty(M) ||
                z === A ||
                (z === void 0 && A === void 0) ||
                dc(t, e, M, z, a, A));
          return;
        }
    }
    for (var S in l)
      ((z = l[S]),
        l.hasOwnProperty(S) &&
          z != null &&
          !a.hasOwnProperty(S) &&
          pt(t, e, S, null, a, z));
    for (x in a)
      ((z = a[x]),
        (A = l[x]),
        !a.hasOwnProperty(x) ||
          z === A ||
          (z == null && A == null) ||
          pt(t, e, x, z, a, A));
  }
  function Ed(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function xy() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var t = 0, e = 0, l = performance.getEntriesByType("resource"), a = 0;
        a < l.length;
        a++
      ) {
        var u = l[a],
          n = u.transferSize,
          i = u.initiatorType,
          r = u.duration;
        if (n && r && Ed(i)) {
          for (i = 0, r = u.responseEnd, a += 1; a < l.length; a++) {
            var h = l[a],
              T = h.startTime;
            if (T > r) break;
            var M = h.transferSize,
              x = h.initiatorType;
            M &&
              Ed(x) &&
              ((h = h.responseEnd), (i += M * (h < r ? 1 : (r - T) / (h - T))));
          }
          if ((--a, (e += (8 * (n + i)) / (u.duration / 1e3)), t++, 10 < t))
            break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection &&
      ((t = navigator.connection.downlink), typeof t == "number")
      ? t
      : 5;
  }
  var hc = null,
    mc = null;
  function Zn(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Td(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function zd(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function yc(t, e) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof e.children == "string" ||
      typeof e.children == "number" ||
      typeof e.children == "bigint" ||
      (typeof e.dangerouslySetInnerHTML == "object" &&
        e.dangerouslySetInnerHTML !== null &&
        e.dangerouslySetInnerHTML.__html != null)
    );
  }
  var vc = null;
  function Ny() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === vc
        ? !1
        : ((vc = t), !0)
      : ((vc = null), !1);
  }
  var Ad = typeof setTimeout == "function" ? setTimeout : void 0,
    Hy = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Od = typeof Promise == "function" ? Promise : void 0,
    By =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Od < "u"
          ? function (t) {
              return Od.resolve(null).then(t).catch(qy);
            }
          : Ad;
  function qy(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function zl(t) {
    return t === "head";
  }
  function _d(t, e) {
    var l = e,
      a = 0;
    do {
      var u = l.nextSibling;
      if ((t.removeChild(l), u && u.nodeType === 8))
        if (((l = u.data), l === "/$" || l === "/&")) {
          if (a === 0) {
            (t.removeChild(u), Ha(e));
            return;
          }
          a--;
        } else if (
          l === "$" ||
          l === "$?" ||
          l === "$~" ||
          l === "$!" ||
          l === "&"
        )
          a++;
        else if (l === "html") zu(t.ownerDocument.documentElement);
        else if (l === "head") {
          ((l = t.ownerDocument.head), zu(l));
          for (var n = l.firstChild; n; ) {
            var i = n.nextSibling,
              r = n.nodeName;
            (n[Xa] ||
              r === "SCRIPT" ||
              r === "STYLE" ||
              (r === "LINK" && n.rel.toLowerCase() === "stylesheet") ||
              l.removeChild(n),
              (n = i));
          }
        } else l === "body" && zu(t.ownerDocument.body);
      l = u;
    } while (l);
    Ha(e);
  }
  function Md(t, e) {
    var l = t;
    t = 0;
    do {
      var a = l.nextSibling;
      if (
        (l.nodeType === 1
          ? e
            ? ((l._stashedDisplay = l.style.display),
              (l.style.display = "none"))
            : ((l.style.display = l._stashedDisplay || ""),
              l.getAttribute("style") === "" && l.removeAttribute("style"))
          : l.nodeType === 3 &&
            (e
              ? ((l._stashedText = l.nodeValue), (l.nodeValue = ""))
              : (l.nodeValue = l._stashedText || "")),
        a && a.nodeType === 8)
      )
        if (((l = a.data), l === "/$")) {
          if (t === 0) break;
          t--;
        } else (l !== "$" && l !== "$?" && l !== "$~" && l !== "$!") || t++;
      l = a;
    } while (l);
  }
  function gc(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var l = e;
      switch (((e = e.nextSibling), l.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (gc(l), Ei(l));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(l);
    }
  }
  function jy(t, e, l, a) {
    for (; t.nodeType === 1; ) {
      var u = l;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (a) {
        if (!t[Xa])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((n = t.getAttribute("rel")),
                n === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                n !== u.rel ||
                t.getAttribute("href") !==
                  (u.href == null || u.href === "" ? null : u.href) ||
                t.getAttribute("crossorigin") !==
                  (u.crossOrigin == null ? null : u.crossOrigin) ||
                t.getAttribute("title") !== (u.title == null ? null : u.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((n = t.getAttribute("src")),
                (n !== (u.src == null ? null : u.src) ||
                  t.getAttribute("type") !== (u.type == null ? null : u.type) ||
                  t.getAttribute("crossorigin") !==
                    (u.crossOrigin == null ? null : u.crossOrigin)) &&
                  n &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var n = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && t.getAttribute("name") === n) return t;
      } else return t;
      if (((t = ze(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function Yy(t, e, l) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !l) ||
        ((t = ze(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Dd(t, e) {
    for (; t.nodeType !== 8; )
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !e) ||
        ((t = ze(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function pc(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Sc(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState !== "loading")
    );
  }
  function Ly(t, e) {
    var l = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || l.readyState !== "loading") e();
    else {
      var a = function () {
        (e(), l.removeEventListener("DOMContentLoaded", a));
      };
      (l.addEventListener("DOMContentLoaded", a), (t._reactRetry = a));
    }
  }
  function ze(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (
          ((e = t.data),
          e === "$" ||
            e === "$!" ||
            e === "$?" ||
            e === "$~" ||
            e === "&" ||
            e === "F!" ||
            e === "F")
        )
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var bc = null;
  function Rd(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "/$" || l === "/&") {
          if (e === 0) return ze(t.nextSibling);
          e--;
        } else
          (l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&") ||
            e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Cd(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var l = t.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (e === 0) return t;
          e--;
        } else (l !== "/$" && l !== "/&") || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Ud(t, e, l) {
    switch (((e = Zn(l)), t)) {
      case "html":
        if (((t = e.documentElement), !t)) throw Error(c(452));
        return t;
      case "head":
        if (((t = e.head), !t)) throw Error(c(453));
        return t;
      case "body":
        if (((t = e.body), !t)) throw Error(c(454));
        return t;
      default:
        throw Error(c(451));
    }
  }
  function zu(t) {
    for (var e = t.attributes; e.length; ) t.removeAttributeNode(e[0]);
    Ei(t);
  }
  var Ae = new Map(),
    xd = new Set();
  function Vn(t) {
    return typeof t.getRootNode == "function"
      ? t.getRootNode()
      : t.nodeType === 9
        ? t
        : t.ownerDocument;
  }
  var el = j.d;
  j.d = { f: Gy, r: Xy, D: Qy, C: Zy, L: Vy, m: wy, X: Jy, S: Ky, M: $y };
  function Gy() {
    var t = el.f(),
      e = Bn();
    return t || e;
  }
  function Xy(t) {
    var e = Pl(t);
    e !== null && e.tag === 5 && e.type === "form" ? Wo(e) : el.r(t);
  }
  var Ua = typeof document > "u" ? null : document;
  function Nd(t, e, l) {
    var a = Ua;
    if (a && typeof e == "string" && e) {
      var u = ve(e);
      ((u = 'link[rel="' + t + '"][href="' + u + '"]'),
        typeof l == "string" && (u += '[crossorigin="' + l + '"]'),
        xd.has(u) ||
          (xd.add(u),
          (t = { rel: t, crossOrigin: l, href: e }),
          a.querySelector(u) === null &&
            ((e = a.createElement("link")),
            wt(e, "link", t),
            Lt(e),
            a.head.appendChild(e))));
    }
  }
  function Qy(t) {
    (el.D(t), Nd("dns-prefetch", t, null));
  }
  function Zy(t, e) {
    (el.C(t, e), Nd("preconnect", t, e));
  }
  function Vy(t, e, l) {
    el.L(t, e, l);
    var a = Ua;
    if (a && t && e) {
      var u = 'link[rel="preload"][as="' + ve(e) + '"]';
      e === "image" && l && l.imageSrcSet
        ? ((u += '[imagesrcset="' + ve(l.imageSrcSet) + '"]'),
          typeof l.imageSizes == "string" &&
            (u += '[imagesizes="' + ve(l.imageSizes) + '"]'))
        : (u += '[href="' + ve(t) + '"]');
      var n = u;
      switch (e) {
        case "style":
          n = xa(t);
          break;
        case "script":
          n = Na(t);
      }
      Ae.has(n) ||
        ((t = R(
          {
            rel: "preload",
            href: e === "image" && l && l.imageSrcSet ? void 0 : t,
            as: e,
          },
          l,
        )),
        Ae.set(n, t),
        a.querySelector(u) !== null ||
          (e === "style" && a.querySelector(Au(n))) ||
          (e === "script" && a.querySelector(Ou(n))) ||
          ((e = a.createElement("link")),
          wt(e, "link", t),
          Lt(e),
          a.head.appendChild(e)));
    }
  }
  function wy(t, e) {
    el.m(t, e);
    var l = Ua;
    if (l && t) {
      var a = e && typeof e.as == "string" ? e.as : "script",
        u =
          'link[rel="modulepreload"][as="' + ve(a) + '"][href="' + ve(t) + '"]',
        n = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          n = Na(t);
      }
      if (
        !Ae.has(n) &&
        ((t = R({ rel: "modulepreload", href: t }, e)),
        Ae.set(n, t),
        l.querySelector(u) === null)
      ) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Ou(n))) return;
        }
        ((a = l.createElement("link")),
          wt(a, "link", t),
          Lt(a),
          l.head.appendChild(a));
      }
    }
  }
  function Ky(t, e, l) {
    el.S(t, e, l);
    var a = Ua;
    if (a && t) {
      var u = ta(a).hoistableStyles,
        n = xa(t);
      e = e || "default";
      var i = u.get(n);
      if (!i) {
        var r = { loading: 0, preload: null };
        if ((i = a.querySelector(Au(n)))) r.loading = 5;
        else {
          ((t = R({ rel: "stylesheet", href: t, "data-precedence": e }, l)),
            (l = Ae.get(n)) && Ec(t, l));
          var h = (i = a.createElement("link"));
          (Lt(h),
            wt(h, "link", t),
            (h._p = new Promise(function (T, M) {
              ((h.onload = T), (h.onerror = M));
            })),
            h.addEventListener("load", function () {
              r.loading |= 1;
            }),
            h.addEventListener("error", function () {
              r.loading |= 2;
            }),
            (r.loading |= 4),
            wn(i, e, a));
        }
        ((i = { type: "stylesheet", instance: i, count: 1, state: r }),
          u.set(n, i));
      }
    }
  }
  function Jy(t, e) {
    el.X(t, e);
    var l = Ua;
    if (l && t) {
      var a = ta(l).hoistableScripts,
        u = Na(t),
        n = a.get(u);
      n ||
        ((n = l.querySelector(Ou(u))),
        n ||
          ((t = R({ src: t, async: !0 }, e)),
          (e = Ae.get(u)) && Tc(t, e),
          (n = l.createElement("script")),
          Lt(n),
          wt(n, "link", t),
          l.head.appendChild(n)),
        (n = { type: "script", instance: n, count: 1, state: null }),
        a.set(u, n));
    }
  }
  function $y(t, e) {
    el.M(t, e);
    var l = Ua;
    if (l && t) {
      var a = ta(l).hoistableScripts,
        u = Na(t),
        n = a.get(u);
      n ||
        ((n = l.querySelector(Ou(u))),
        n ||
          ((t = R({ src: t, async: !0, type: "module" }, e)),
          (e = Ae.get(u)) && Tc(t, e),
          (n = l.createElement("script")),
          Lt(n),
          wt(n, "link", t),
          l.head.appendChild(n)),
        (n = { type: "script", instance: n, count: 1, state: null }),
        a.set(u, n));
    }
  }
  function Hd(t, e, l, a) {
    var u = (u = lt.current) ? Vn(u) : null;
    if (!u) throw Error(c(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string"
          ? ((e = xa(l.href)),
            (l = ta(u).hoistableStyles),
            (a = l.get(e)),
            a ||
              ((a = { type: "style", instance: null, count: 0, state: null }),
              l.set(e, a)),
            a)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          l.rel === "stylesheet" &&
          typeof l.href == "string" &&
          typeof l.precedence == "string"
        ) {
          t = xa(l.href);
          var n = ta(u).hoistableStyles,
            i = n.get(t);
          if (
            (i ||
              ((u = u.ownerDocument || u),
              (i = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              n.set(t, i),
              (n = u.querySelector(Au(t))) &&
                !n._p &&
                ((i.instance = n), (i.state.loading = 5)),
              Ae.has(t) ||
                ((l = {
                  rel: "preload",
                  as: "style",
                  href: l.href,
                  crossOrigin: l.crossOrigin,
                  integrity: l.integrity,
                  media: l.media,
                  hrefLang: l.hrefLang,
                  referrerPolicy: l.referrerPolicy,
                }),
                Ae.set(t, l),
                n || Wy(u, t, l, i.state))),
            e && a === null)
          )
            throw Error(c(528, ""));
          return i;
        }
        if (e && a !== null) throw Error(c(529, ""));
        return null;
      case "script":
        return (
          (e = l.async),
          (l = l.src),
          typeof l == "string" &&
          e &&
          typeof e != "function" &&
          typeof e != "symbol"
            ? ((e = Na(l)),
              (l = ta(u).hoistableScripts),
              (a = l.get(e)),
              a ||
                ((a = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                l.set(e, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(c(444, t));
    }
  }
  function xa(t) {
    return 'href="' + ve(t) + '"';
  }
  function Au(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Bd(t) {
    return R({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function Wy(t, e, l, a) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]")
      ? (a.loading = 1)
      : ((e = t.createElement("link")),
        (a.preload = e),
        e.addEventListener("load", function () {
          return (a.loading |= 1);
        }),
        e.addEventListener("error", function () {
          return (a.loading |= 2);
        }),
        wt(e, "link", l),
        Lt(e),
        t.head.appendChild(e));
  }
  function Na(t) {
    return '[src="' + ve(t) + '"]';
  }
  function Ou(t) {
    return "script[async]" + t;
  }
  function qd(t, e, l) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var a = t.querySelector('style[data-href~="' + ve(l.href) + '"]');
          if (a) return ((e.instance = a), Lt(a), a);
          var u = R({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null,
          });
          return (
            (a = (t.ownerDocument || t).createElement("style")),
            Lt(a),
            wt(a, "style", u),
            wn(a, l.precedence, t),
            (e.instance = a)
          );
        case "stylesheet":
          u = xa(l.href);
          var n = t.querySelector(Au(u));
          if (n) return ((e.state.loading |= 4), (e.instance = n), Lt(n), n);
          ((a = Bd(l)),
            (u = Ae.get(u)) && Ec(a, u),
            (n = (t.ownerDocument || t).createElement("link")),
            Lt(n));
          var i = n;
          return (
            (i._p = new Promise(function (r, h) {
              ((i.onload = r), (i.onerror = h));
            })),
            wt(n, "link", a),
            (e.state.loading |= 4),
            wn(n, l.precedence, t),
            (e.instance = n)
          );
        case "script":
          return (
            (n = Na(l.src)),
            (u = t.querySelector(Ou(n)))
              ? ((e.instance = u), Lt(u), u)
              : ((a = l),
                (u = Ae.get(n)) && ((a = R({}, l)), Tc(a, u)),
                (t = t.ownerDocument || t),
                (u = t.createElement("script")),
                Lt(u),
                wt(u, "link", a),
                t.head.appendChild(u),
                (e.instance = u))
          );
        case "void":
          return null;
        default:
          throw Error(c(443, e.type));
      }
    else
      e.type === "stylesheet" &&
        (e.state.loading & 4) === 0 &&
        ((a = e.instance), (e.state.loading |= 4), wn(a, l.precedence, t));
    return e.instance;
  }
  function wn(t, e, l) {
    for (
      var a = l.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]',
        ),
        u = a.length ? a[a.length - 1] : null,
        n = u,
        i = 0;
      i < a.length;
      i++
    ) {
      var r = a[i];
      if (r.dataset.precedence === e) n = r;
      else if (n !== u) break;
    }
    n
      ? n.parentNode.insertBefore(t, n.nextSibling)
      : ((e = l.nodeType === 9 ? l.head : l), e.insertBefore(t, e.firstChild));
  }
  function Ec(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title));
  }
  function Tc(t, e) {
    (t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity));
  }
  var Kn = null;
  function jd(t, e, l) {
    if (Kn === null) {
      var a = new Map(),
        u = (Kn = new Map());
      u.set(l, a);
    } else ((u = Kn), (a = u.get(l)), a || ((a = new Map()), u.set(l, a)));
    if (a.has(t)) return a;
    for (
      a.set(t, null), l = l.getElementsByTagName(t), u = 0;
      u < l.length;
      u++
    ) {
      var n = l[u];
      if (
        !(
          n[Xa] ||
          n[Xt] ||
          (t === "link" && n.getAttribute("rel") === "stylesheet")
        ) &&
        n.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var i = n.getAttribute(e) || "";
        i = t + i;
        var r = a.get(i);
        r ? r.push(n) : a.set(i, [n]);
      }
    }
    return a;
  }
  function Yd(t, e, l) {
    ((t = t.ownerDocument || t),
      t.head.insertBefore(
        l,
        e === "title" ? t.querySelector("head > title") : null,
      ));
  }
  function ky(t, e, l) {
    if (l === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof e.precedence != "string" ||
          typeof e.href != "string" ||
          e.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof e.rel != "string" ||
          typeof e.href != "string" ||
          e.href === "" ||
          e.onLoad ||
          e.onError
        )
          break;
        switch (e.rel) {
          case "stylesheet":
            return (
              (t = e.disabled),
              typeof e.precedence == "string" && t == null
            );
          default:
            return !0;
        }
      case "script":
        if (
          e.async &&
          typeof e.async != "function" &&
          typeof e.async != "symbol" &&
          !e.onLoad &&
          !e.onError &&
          e.src &&
          typeof e.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Ld(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Fy(t, e, l, a) {
    if (
      l.type === "stylesheet" &&
      (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
      (l.state.loading & 4) === 0
    ) {
      if (l.instance === null) {
        var u = xa(a.href),
          n = e.querySelector(Au(u));
        if (n) {
          ((e = n._p),
            e !== null &&
              typeof e == "object" &&
              typeof e.then == "function" &&
              (t.count++, (t = Jn.bind(t)), e.then(t, t)),
            (l.state.loading |= 4),
            (l.instance = n),
            Lt(n));
          return;
        }
        ((n = e.ownerDocument || e),
          (a = Bd(a)),
          (u = Ae.get(u)) && Ec(a, u),
          (n = n.createElement("link")),
          Lt(n));
        var i = n;
        ((i._p = new Promise(function (r, h) {
          ((i.onload = r), (i.onerror = h));
        })),
          wt(n, "link", a),
          (l.instance = n));
      }
      (t.stylesheets === null && (t.stylesheets = new Map()),
        t.stylesheets.set(l, e),
        (e = l.state.preload) &&
          (l.state.loading & 3) === 0 &&
          (t.count++,
          (l = Jn.bind(t)),
          e.addEventListener("load", l),
          e.addEventListener("error", l)));
    }
  }
  var zc = 0;
  function Iy(t, e) {
    return (
      t.stylesheets && t.count === 0 && Wn(t, t.stylesheets),
      0 < t.count || 0 < t.imgCount
        ? function (l) {
            var a = setTimeout(function () {
              if ((t.stylesheets && Wn(t, t.stylesheets), t.unsuspend)) {
                var n = t.unsuspend;
                ((t.unsuspend = null), n());
              }
            }, 6e4 + e);
            0 < t.imgBytes && zc === 0 && (zc = 62500 * xy());
            var u = setTimeout(
              function () {
                if (
                  ((t.waitingForImages = !1),
                  t.count === 0 &&
                    (t.stylesheets && Wn(t, t.stylesheets), t.unsuspend))
                ) {
                  var n = t.unsuspend;
                  ((t.unsuspend = null), n());
                }
              },
              (t.imgBytes > zc ? 50 : 800) + e,
            );
            return (
              (t.unsuspend = l),
              function () {
                ((t.unsuspend = null), clearTimeout(a), clearTimeout(u));
              }
            );
          }
        : null
    );
  }
  function Jn() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) Wn(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        ((this.unsuspend = null), t());
      }
    }
  }
  var $n = null;
  function Wn(t, e) {
    ((t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        ($n = new Map()),
        e.forEach(Py, t),
        ($n = null),
        Jn.call(t)));
  }
  function Py(t, e) {
    if (!(e.state.loading & 4)) {
      var l = $n.get(t);
      if (l) var a = l.get(null);
      else {
        ((l = new Map()), $n.set(t, l));
        for (
          var u = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]",
            ),
            n = 0;
          n < u.length;
          n++
        ) {
          var i = u[n];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") &&
            (l.set(i.dataset.precedence, i), (a = i));
        }
        a && l.set(null, a);
      }
      ((u = e.instance),
        (i = u.getAttribute("data-precedence")),
        (n = l.get(i) || a),
        n === a && l.set(null, u),
        l.set(i, u),
        this.count++,
        (a = Jn.bind(this)),
        u.addEventListener("load", a),
        u.addEventListener("error", a),
        n
          ? n.parentNode.insertBefore(u, n.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(u, t.firstChild)),
        (e.state.loading |= 4));
    }
  }
  var _u = {
    $$typeof: $,
    Provider: null,
    Consumer: null,
    _currentValue: W,
    _currentValue2: W,
    _threadCount: 0,
  };
  function tv(t, e, l, a, u, n, i, r, h) {
    ((this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = gi(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = gi(0)),
      (this.hiddenUpdates = gi(null)),
      (this.identifierPrefix = a),
      (this.onUncaughtError = u),
      (this.onCaughtError = n),
      (this.onRecoverableError = i),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = h),
      (this.incompleteTransitions = new Map()));
  }
  function Gd(t, e, l, a, u, n, i, r, h, T, M, x) {
    return (
      (t = new tv(t, e, l, i, h, T, M, x, r)),
      (e = 1),
      n === !0 && (e |= 24),
      (n = re(3, null, null, e)),
      (t.current = n),
      (n.stateNode = t),
      (e = ef()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (n.memoizedState = { element: a, isDehydrated: l, cache: e }),
      nf(n),
      t
    );
  }
  function Xd(t) {
    return t ? ((t = oa), t) : oa;
  }
  function Qd(t, e, l, a, u, n) {
    ((u = Xd(u)),
      a.context === null ? (a.context = u) : (a.pendingContext = u),
      (a = dl(e)),
      (a.payload = { element: l }),
      (n = n === void 0 ? null : n),
      n !== null && (a.callback = n),
      (l = hl(t, a, e)),
      l !== null && (le(l, t, e), uu(l, t, e)));
  }
  function Zd(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var l = t.retryLane;
      t.retryLane = l !== 0 && l < e ? l : e;
    }
  }
  function Ac(t, e) {
    (Zd(t, e), (t = t.alternate) && Zd(t, e));
  }
  function Vd(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = jl(t, 67108864);
      (e !== null && le(e, t, 67108864), Ac(t, 67108864));
    }
  }
  function wd(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = me();
      e = pi(e);
      var l = jl(t, e);
      (l !== null && le(l, t, e), Ac(t, e));
    }
  }
  var kn = !0;
  function ev(t, e, l, a) {
    var u = C.T;
    C.T = null;
    var n = j.p;
    try {
      ((j.p = 2), Oc(t, e, l, a));
    } finally {
      ((j.p = n), (C.T = u));
    }
  }
  function lv(t, e, l, a) {
    var u = C.T;
    C.T = null;
    var n = j.p;
    try {
      ((j.p = 8), Oc(t, e, l, a));
    } finally {
      ((j.p = n), (C.T = u));
    }
  }
  function Oc(t, e, l, a) {
    if (kn) {
      var u = _c(a);
      if (u === null) (sc(t, e, a, Fn, l), Jd(t, a));
      else if (uv(u, t, e, l, a)) a.stopPropagation();
      else if ((Jd(t, a), e & 4 && -1 < av.indexOf(t))) {
        for (; u !== null; ) {
          var n = Pl(u);
          if (n !== null)
            switch (n.tag) {
              case 3:
                if (((n = n.stateNode), n.current.memoizedState.isDehydrated)) {
                  var i = xl(n.pendingLanes);
                  if (i !== 0) {
                    var r = n;
                    for (r.pendingLanes |= 2, r.entangledLanes |= 2; i; ) {
                      var h = 1 << (31 - fe(i));
                      ((r.entanglements[1] |= h), (i &= ~h));
                    }
                    (Ne(n), (st & 6) === 0 && ((Nn = ne() + 500), bu(0)));
                  }
                }
                break;
              case 31:
              case 13:
                ((r = jl(n, 2)), r !== null && le(r, n, 2), Bn(), Ac(n, 2));
            }
          if (((n = _c(a)), n === null && sc(t, e, a, Fn, l), n === u)) break;
          u = n;
        }
        u !== null && a.stopPropagation();
      } else sc(t, e, a, null, l);
    }
  }
  function _c(t) {
    return ((t = Mi(t)), Mc(t));
  }
  var Fn = null;
  function Mc(t) {
    if (((Fn = null), (t = Il(t)), t !== null)) {
      var e = y(t);
      if (e === null) t = null;
      else {
        var l = e.tag;
        if (l === 13) {
          if (((t = b(e)), t !== null)) return t;
          t = null;
        } else if (l === 31) {
          if (((t = O(e)), t !== null)) return t;
          t = null;
        } else if (l === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return ((Fn = t), null);
  }
  function Kd(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Qh()) {
          case Pc:
            return 2;
          case tr:
            return 8;
          case Lu:
          case Zh:
            return 32;
          case er:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Dc = !1,
    Al = null,
    Ol = null,
    _l = null,
    Mu = new Map(),
    Du = new Map(),
    Ml = [],
    av =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function Jd(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Al = null;
        break;
      case "dragenter":
      case "dragleave":
        Ol = null;
        break;
      case "mouseover":
      case "mouseout":
        _l = null;
        break;
      case "pointerover":
      case "pointerout":
        Mu.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Du.delete(e.pointerId);
    }
  }
  function Ru(t, e, l, a, u, n) {
    return t === null || t.nativeEvent !== n
      ? ((t = {
          blockedOn: e,
          domEventName: l,
          eventSystemFlags: a,
          nativeEvent: n,
          targetContainers: [u],
        }),
        e !== null && ((e = Pl(e)), e !== null && Vd(e)),
        t)
      : ((t.eventSystemFlags |= a),
        (e = t.targetContainers),
        u !== null && e.indexOf(u) === -1 && e.push(u),
        t);
  }
  function uv(t, e, l, a, u) {
    switch (e) {
      case "focusin":
        return ((Al = Ru(Al, t, e, l, a, u)), !0);
      case "dragenter":
        return ((Ol = Ru(Ol, t, e, l, a, u)), !0);
      case "mouseover":
        return ((_l = Ru(_l, t, e, l, a, u)), !0);
      case "pointerover":
        var n = u.pointerId;
        return (Mu.set(n, Ru(Mu.get(n) || null, t, e, l, a, u)), !0);
      case "gotpointercapture":
        return (
          (n = u.pointerId),
          Du.set(n, Ru(Du.get(n) || null, t, e, l, a, u)),
          !0
        );
    }
    return !1;
  }
  function $d(t) {
    var e = Il(t.target);
    if (e !== null) {
      var l = y(e);
      if (l !== null) {
        if (((e = l.tag), e === 13)) {
          if (((e = b(l)), e !== null)) {
            ((t.blockedOn = e),
              fr(t.priority, function () {
                wd(l);
              }));
            return;
          }
        } else if (e === 31) {
          if (((e = O(l)), e !== null)) {
            ((t.blockedOn = e),
              fr(t.priority, function () {
                wd(l);
              }));
            return;
          }
        } else if (e === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function In(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var l = _c(t.nativeEvent);
      if (l === null) {
        l = t.nativeEvent;
        var a = new l.constructor(l.type, l);
        ((_i = a), l.target.dispatchEvent(a), (_i = null));
      } else return ((e = Pl(l)), e !== null && Vd(e), (t.blockedOn = l), !1);
      e.shift();
    }
    return !0;
  }
  function Wd(t, e, l) {
    In(t) && l.delete(e);
  }
  function nv() {
    ((Dc = !1),
      Al !== null && In(Al) && (Al = null),
      Ol !== null && In(Ol) && (Ol = null),
      _l !== null && In(_l) && (_l = null),
      Mu.forEach(Wd),
      Du.forEach(Wd));
  }
  function Pn(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      Dc ||
        ((Dc = !0),
        f.unstable_scheduleCallback(f.unstable_NormalPriority, nv)));
  }
  var ti = null;
  function kd(t) {
    ti !== t &&
      ((ti = t),
      f.unstable_scheduleCallback(f.unstable_NormalPriority, function () {
        ti === t && (ti = null);
        for (var e = 0; e < t.length; e += 3) {
          var l = t[e],
            a = t[e + 1],
            u = t[e + 2];
          if (typeof a != "function") {
            if (Mc(a || l) === null) continue;
            break;
          }
          var n = Pl(l);
          n !== null &&
            (t.splice(e, 3),
            (e -= 3),
            _f(n, { pending: !0, data: u, method: l.method, action: a }, a, u));
        }
      }));
  }
  function Ha(t) {
    function e(h) {
      return Pn(h, t);
    }
    (Al !== null && Pn(Al, t),
      Ol !== null && Pn(Ol, t),
      _l !== null && Pn(_l, t),
      Mu.forEach(e),
      Du.forEach(e));
    for (var l = 0; l < Ml.length; l++) {
      var a = Ml[l];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Ml.length && ((l = Ml[0]), l.blockedOn === null); )
      ($d(l), l.blockedOn === null && Ml.shift());
    if (((l = (t.ownerDocument || t).$$reactFormReplay), l != null))
      for (a = 0; a < l.length; a += 3) {
        var u = l[a],
          n = l[a + 1],
          i = u[kt] || null;
        if (typeof n == "function") i || kd(l);
        else if (i) {
          var r = null;
          if (n && n.hasAttribute("formAction")) {
            if (((u = n), (i = n[kt] || null))) r = i.formAction;
            else if (Mc(u) !== null) continue;
          } else r = i.action;
          (typeof r == "function" ? (l[a + 1] = r) : (l.splice(a, 3), (a -= 3)),
            kd(l));
        }
      }
  }
  function Fd() {
    function t(n) {
      n.canIntercept &&
        n.info === "react-transition" &&
        n.intercept({
          handler: function () {
            return new Promise(function (i) {
              return (u = i);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function e() {
      (u !== null && (u(), (u = null)), a || setTimeout(l, 20));
    }
    function l() {
      if (!a && !navigation.transition) {
        var n = navigation.currentEntry;
        n &&
          n.url != null &&
          navigation.navigate(n.url, {
            state: n.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var a = !1,
        u = null;
      return (
        navigation.addEventListener("navigate", t),
        navigation.addEventListener("navigatesuccess", e),
        navigation.addEventListener("navigateerror", e),
        setTimeout(l, 100),
        function () {
          ((a = !0),
            navigation.removeEventListener("navigate", t),
            navigation.removeEventListener("navigatesuccess", e),
            navigation.removeEventListener("navigateerror", e),
            u !== null && (u(), (u = null)));
        }
      );
    }
  }
  function Rc(t) {
    this._internalRoot = t;
  }
  ((ei.prototype.render = Rc.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(c(409));
      var l = e.current,
        a = me();
      Qd(l, a, t, e, null, null);
    }),
    (ei.prototype.unmount = Rc.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          (Qd(t.current, 2, null, t, null, null), Bn(), (e[Fl] = null));
        }
      }));
  function ei(t) {
    this._internalRoot = t;
  }
  ei.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = ir();
      t = { blockedOn: null, target: t, priority: e };
      for (var l = 0; l < Ml.length && e !== 0 && e < Ml[l].priority; l++);
      (Ml.splice(l, 0, t), l === 0 && $d(t));
    }
  };
  var Id = o.version;
  if (Id !== "19.2.0") throw Error(c(527, Id, "19.2.0"));
  j.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(c(188))
        : ((t = Object.keys(t).join(",")), Error(c(268, t)));
    return (
      (t = m(e)),
      (t = t !== null ? _(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var iv = {
    bundleType: 0,
    version: "19.2.0",
    rendererPackageName: "react-dom",
    currentDispatcherRef: C,
    reconcilerVersion: "19.2.0",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var li = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!li.isDisabled && li.supportsFiber)
      try {
        ((Ya = li.inject(iv)), (ie = li));
      } catch {}
  }
  return (
    (Uu.createRoot = function (t, e) {
      if (!d(t)) throw Error(c(299));
      var l = !1,
        a = "",
        u = ns,
        n = is,
        i = fs;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (l = !0),
          e.identifierPrefix !== void 0 && (a = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (u = e.onUncaughtError),
          e.onCaughtError !== void 0 && (n = e.onCaughtError),
          e.onRecoverableError !== void 0 && (i = e.onRecoverableError)),
        (e = Gd(t, 1, !1, null, null, l, a, null, u, n, i, Fd)),
        (t[Fl] = e.current),
        oc(t),
        new Rc(e)
      );
    }),
    (Uu.hydrateRoot = function (t, e, l) {
      if (!d(t)) throw Error(c(299));
      var a = !1,
        u = "",
        n = ns,
        i = is,
        r = fs,
        h = null;
      return (
        l != null &&
          (l.unstable_strictMode === !0 && (a = !0),
          l.identifierPrefix !== void 0 && (u = l.identifierPrefix),
          l.onUncaughtError !== void 0 && (n = l.onUncaughtError),
          l.onCaughtError !== void 0 && (i = l.onCaughtError),
          l.onRecoverableError !== void 0 && (r = l.onRecoverableError),
          l.formState !== void 0 && (h = l.formState)),
        (e = Gd(t, 1, !0, e, l ?? null, a, u, h, n, i, r, Fd)),
        (e.context = Xd(null)),
        (l = e.current),
        (a = me()),
        (a = pi(a)),
        (u = dl(a)),
        (u.callback = null),
        hl(l, u, a),
        (l = a),
        (e.current.lanes = l),
        Ga(e, l),
        Ne(e),
        (t[Fl] = e.current),
        oc(t),
        new ei(e)
      );
    }),
    (Uu.version = "19.2.0"),
    Uu
  );
}
var ch;
function gv() {
  if (ch) return xc.exports;
  ch = 1;
  function f() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f);
      } catch (o) {
        console.error(o);
      }
  }
  return (f(), (xc.exports = vv()), xc.exports);
}
var pv = gv();
const Sv = cv(pv);
/**
 * react-router v7.9.5
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ var rh = "popstate";
function bv(f = {}) {
  function o(c, d) {
    let { pathname: y, search: b, hash: O } = c.location;
    return Gc(
      "",
      { pathname: y, search: b, hash: O },
      (d.state && d.state.usr) || null,
      (d.state && d.state.key) || "default",
    );
  }
  function s(c, d) {
    return typeof d == "string" ? d : Hu(d);
  }
  return Tv(o, s, null, f);
}
function _t(f, o) {
  if (f === !1 || f === null || typeof f > "u") throw new Error(o);
}
function He(f, o) {
  if (!f) {
    typeof console < "u" && console.warn(o);
    try {
      throw new Error(o);
    } catch {}
  }
}
function Ev() {
  return Math.random().toString(36).substring(2, 10);
}
function oh(f, o) {
  return { usr: f.state, key: f.key, idx: o };
}
function Gc(f, o, s = null, c) {
  return {
    pathname: typeof f == "string" ? f : f.pathname,
    search: "",
    hash: "",
    ...(typeof o == "string" ? Ba(o) : o),
    state: s,
    key: (o && o.key) || c || Ev(),
  };
}
function Hu({ pathname: f = "/", search: o = "", hash: s = "" }) {
  return (
    o && o !== "?" && (f += o.charAt(0) === "?" ? o : "?" + o),
    s && s !== "#" && (f += s.charAt(0) === "#" ? s : "#" + s),
    f
  );
}
function Ba(f) {
  let o = {};
  if (f) {
    let s = f.indexOf("#");
    s >= 0 && ((o.hash = f.substring(s)), (f = f.substring(0, s)));
    let c = f.indexOf("?");
    (c >= 0 && ((o.search = f.substring(c)), (f = f.substring(0, c))),
      f && (o.pathname = f));
  }
  return o;
}
function Tv(f, o, s, c = {}) {
  let { window: d = document.defaultView, v5Compat: y = !1 } = c,
    b = d.history,
    O = "POP",
    p = null,
    m = _();
  m == null && ((m = 0), b.replaceState({ ...b.state, idx: m }, ""));
  function _() {
    return (b.state || { idx: null }).idx;
  }
  function R() {
    O = "POP";
    let B = _(),
      q = B == null ? null : B - m;
    ((m = B), p && p({ action: O, location: w.location, delta: q }));
  }
  function H(B, q) {
    O = "PUSH";
    let L = Gc(w.location, B, q);
    m = _() + 1;
    let $ = oh(L, m),
      dt = w.createHref(L);
    try {
      b.pushState($, "", dt);
    } catch (ct) {
      if (ct instanceof DOMException && ct.name === "DataCloneError") throw ct;
      d.location.assign(dt);
    }
    y && p && p({ action: O, location: w.location, delta: 1 });
  }
  function G(B, q) {
    O = "REPLACE";
    let L = Gc(w.location, B, q);
    m = _();
    let $ = oh(L, m),
      dt = w.createHref(L);
    (b.replaceState($, "", dt),
      y && p && p({ action: O, location: w.location, delta: 0 }));
  }
  function X(B) {
    return zv(B);
  }
  let w = {
    get action() {
      return O;
    },
    get location() {
      return f(d, b);
    },
    listen(B) {
      if (p) throw new Error("A history only accepts one active listener");
      return (
        d.addEventListener(rh, R),
        (p = B),
        () => {
          (d.removeEventListener(rh, R), (p = null));
        }
      );
    },
    createHref(B) {
      return o(d, B);
    },
    createURL: X,
    encodeLocation(B) {
      let q = X(B);
      return { pathname: q.pathname, search: q.search, hash: q.hash };
    },
    push: H,
    replace: G,
    go(B) {
      return b.go(B);
    },
  };
  return w;
}
function zv(f, o = !1) {
  let s = "http://localhost";
  (typeof window < "u" &&
    (s =
      window.location.origin !== "null"
        ? window.location.origin
        : window.location.href),
    _t(s, "No window.location.(origin|href) available to create URL"));
  let c = typeof f == "string" ? f : Hu(f);
  return (
    (c = c.replace(/ $/, "%20")),
    !o && c.startsWith("//") && (c = s + c),
    new URL(c, s)
  );
}
function Eh(f, o, s = "/") {
  return Av(f, o, s, !1);
}
function Av(f, o, s, c) {
  let d = typeof o == "string" ? Ba(o) : o,
    y = al(d.pathname || "/", s);
  if (y == null) return null;
  let b = Th(f);
  Ov(b);
  let O = null;
  for (let p = 0; O == null && p < b.length; ++p) {
    let m = qv(y);
    O = Hv(b[p], m, c);
  }
  return O;
}
function Th(f, o = [], s = [], c = "", d = !1) {
  let y = (b, O, p = d, m) => {
    let _ = {
      relativePath: m === void 0 ? b.path || "" : m,
      caseSensitive: b.caseSensitive === !0,
      childrenIndex: O,
      route: b,
    };
    if (_.relativePath.startsWith("/")) {
      if (!_.relativePath.startsWith(c) && p) return;
      (_t(
        _.relativePath.startsWith(c),
        `Absolute route path "${_.relativePath}" nested under path "${c}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`,
      ),
        (_.relativePath = _.relativePath.slice(c.length)));
    }
    let R = ll([c, _.relativePath]),
      H = s.concat(_);
    (b.children &&
      b.children.length > 0 &&
      (_t(
        b.index !== !0,
        `Index routes must not have child routes. Please remove all child routes from route path "${R}".`,
      ),
      Th(b.children, o, H, R, p)),
      !(b.path == null && !b.index) &&
        o.push({ path: R, score: xv(R, b.index), routesMeta: H }));
  };
  return (
    f.forEach((b, O) => {
      if (b.path === "" || !b.path?.includes("?")) y(b, O);
      else for (let p of zh(b.path)) y(b, O, !0, p);
    }),
    o
  );
}
function zh(f) {
  let o = f.split("/");
  if (o.length === 0) return [];
  let [s, ...c] = o,
    d = s.endsWith("?"),
    y = s.replace(/\?$/, "");
  if (c.length === 0) return d ? [y, ""] : [y];
  let b = zh(c.join("/")),
    O = [];
  return (
    O.push(...b.map((p) => (p === "" ? y : [y, p].join("/")))),
    d && O.push(...b),
    O.map((p) => (f.startsWith("/") && p === "" ? "/" : p))
  );
}
function Ov(f) {
  f.sort((o, s) =>
    o.score !== s.score
      ? s.score - o.score
      : Nv(
          o.routesMeta.map((c) => c.childrenIndex),
          s.routesMeta.map((c) => c.childrenIndex),
        ),
  );
}
var _v = /^:[\w-]+$/,
  Mv = 3,
  Dv = 2,
  Rv = 1,
  Cv = 10,
  Uv = -2,
  sh = (f) => f === "*";
function xv(f, o) {
  let s = f.split("/"),
    c = s.length;
  return (
    s.some(sh) && (c += Uv),
    o && (c += Dv),
    s
      .filter((d) => !sh(d))
      .reduce((d, y) => d + (_v.test(y) ? Mv : y === "" ? Rv : Cv), c)
  );
}
function Nv(f, o) {
  return f.length === o.length && f.slice(0, -1).every((c, d) => c === o[d])
    ? f[f.length - 1] - o[o.length - 1]
    : 0;
}
function Hv(f, o, s = !1) {
  let { routesMeta: c } = f,
    d = {},
    y = "/",
    b = [];
  for (let O = 0; O < c.length; ++O) {
    let p = c[O],
      m = O === c.length - 1,
      _ = y === "/" ? o : o.slice(y.length) || "/",
      R = ii(
        { path: p.relativePath, caseSensitive: p.caseSensitive, end: m },
        _,
      ),
      H = p.route;
    if (
      (!R &&
        m &&
        s &&
        !c[c.length - 1].route.index &&
        (R = ii(
          { path: p.relativePath, caseSensitive: p.caseSensitive, end: !1 },
          _,
        )),
      !R)
    )
      return null;
    (Object.assign(d, R.params),
      b.push({
        params: d,
        pathname: ll([y, R.pathname]),
        pathnameBase: Gv(ll([y, R.pathnameBase])),
        route: H,
      }),
      R.pathnameBase !== "/" && (y = ll([y, R.pathnameBase])));
  }
  return b;
}
function ii(f, o) {
  typeof f == "string" && (f = { path: f, caseSensitive: !1, end: !0 });
  let [s, c] = Bv(f.path, f.caseSensitive, f.end),
    d = o.match(s);
  if (!d) return null;
  let y = d[0],
    b = y.replace(/(.)\/+$/, "$1"),
    O = d.slice(1);
  return {
    params: c.reduce((m, { paramName: _, isOptional: R }, H) => {
      if (_ === "*") {
        let X = O[H] || "";
        b = y.slice(0, y.length - X.length).replace(/(.)\/+$/, "$1");
      }
      const G = O[H];
      return (
        R && !G ? (m[_] = void 0) : (m[_] = (G || "").replace(/%2F/g, "/")),
        m
      );
    }, {}),
    pathname: y,
    pathnameBase: b,
    pattern: f,
  };
}
function Bv(f, o = !1, s = !0) {
  He(
    f === "*" || !f.endsWith("*") || f.endsWith("/*"),
    `Route path "${f}" will be treated as if it were "${f.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${f.replace(/\*$/, "/*")}".`,
  );
  let c = [],
    d =
      "^" +
      f
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (b, O, p) => (
            c.push({ paramName: O, isOptional: p != null }),
            p ? "/?([^\\/]+)?" : "/([^\\/]+)"
          ),
        )
        .replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return (
    f.endsWith("*")
      ? (c.push({ paramName: "*" }),
        (d += f === "*" || f === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : s
        ? (d += "\\/*$")
        : f !== "" && f !== "/" && (d += "(?:(?=\\/|$))"),
    [new RegExp(d, o ? void 0 : "i"), c]
  );
}
function qv(f) {
  try {
    return f
      .split("/")
      .map((o) => decodeURIComponent(o).replace(/\//g, "%2F"))
      .join("/");
  } catch (o) {
    return (
      He(
        !1,
        `The URL path "${f}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${o}).`,
      ),
      f
    );
  }
}
function al(f, o) {
  if (o === "/") return f;
  if (!f.toLowerCase().startsWith(o.toLowerCase())) return null;
  let s = o.endsWith("/") ? o.length - 1 : o.length,
    c = f.charAt(s);
  return c && c !== "/" ? null : f.slice(s) || "/";
}
function jv(f, o = "/") {
  let {
    pathname: s,
    search: c = "",
    hash: d = "",
  } = typeof f == "string" ? Ba(f) : f;
  return {
    pathname: s ? (s.startsWith("/") ? s : Yv(s, o)) : o,
    search: Xv(c),
    hash: Qv(d),
  };
}
function Yv(f, o) {
  let s = o.replace(/\/+$/, "").split("/");
  return (
    f.split("/").forEach((d) => {
      d === ".." ? s.length > 1 && s.pop() : d !== "." && s.push(d);
    }),
    s.length > 1 ? s.join("/") : "/"
  );
}
function qc(f, o, s, c) {
  return `Cannot include a '${f}' character in a manually specified \`to.${o}\` field [${JSON.stringify(c)}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function Lv(f) {
  return f.filter(
    (o, s) => s === 0 || (o.route.path && o.route.path.length > 0),
  );
}
function Ah(f) {
  let o = Lv(f);
  return o.map((s, c) => (c === o.length - 1 ? s.pathname : s.pathnameBase));
}
function Oh(f, o, s, c = !1) {
  let d;
  typeof f == "string"
    ? (d = Ba(f))
    : ((d = { ...f }),
      _t(
        !d.pathname || !d.pathname.includes("?"),
        qc("?", "pathname", "search", d),
      ),
      _t(
        !d.pathname || !d.pathname.includes("#"),
        qc("#", "pathname", "hash", d),
      ),
      _t(!d.search || !d.search.includes("#"), qc("#", "search", "hash", d)));
  let y = f === "" || d.pathname === "",
    b = y ? "/" : d.pathname,
    O;
  if (b == null) O = s;
  else {
    let R = o.length - 1;
    if (!c && b.startsWith("..")) {
      let H = b.split("/");
      for (; H[0] === ".."; ) (H.shift(), (R -= 1));
      d.pathname = H.join("/");
    }
    O = R >= 0 ? o[R] : "/";
  }
  let p = jv(d, O),
    m = b && b !== "/" && b.endsWith("/"),
    _ = (y || b === ".") && s.endsWith("/");
  return (!p.pathname.endsWith("/") && (m || _) && (p.pathname += "/"), p);
}
var ll = (f) => f.join("/").replace(/\/\/+/g, "/"),
  Gv = (f) => f.replace(/\/+$/, "").replace(/^\/*/, "/"),
  Xv = (f) => (!f || f === "?" ? "" : f.startsWith("?") ? f : "?" + f),
  Qv = (f) => (!f || f === "#" ? "" : f.startsWith("#") ? f : "#" + f);
function Zv(f) {
  return (
    f != null &&
    typeof f.status == "number" &&
    typeof f.statusText == "string" &&
    typeof f.internal == "boolean" &&
    "data" in f
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var _h = ["POST", "PUT", "PATCH", "DELETE"];
new Set(_h);
var Vv = ["GET", ..._h];
new Set(Vv);
var qa = D.createContext(null);
qa.displayName = "DataRouter";
var ci = D.createContext(null);
ci.displayName = "DataRouterState";
D.createContext(!1);
var Mh = D.createContext({ isTransitioning: !1 });
Mh.displayName = "ViewTransition";
var wv = D.createContext(new Map());
wv.displayName = "Fetchers";
var Kv = D.createContext(null);
Kv.displayName = "Await";
var Be = D.createContext(null);
Be.displayName = "Navigation";
var Bu = D.createContext(null);
Bu.displayName = "Location";
var qe = D.createContext({ outlet: null, matches: [], isDataRoute: !1 });
qe.displayName = "Route";
var Qc = D.createContext(null);
Qc.displayName = "RouteError";
function Jv(f, { relative: o } = {}) {
  _t(
    qu(),
    "useHref() may be used only in the context of a <Router> component.",
  );
  let { basename: s, navigator: c } = D.useContext(Be),
    { hash: d, pathname: y, search: b } = ju(f, { relative: o }),
    O = y;
  return (
    s !== "/" && (O = y === "/" ? s : ll([s, y])),
    c.createHref({ pathname: O, search: b, hash: d })
  );
}
function qu() {
  return D.useContext(Bu) != null;
}
function kl() {
  return (
    _t(
      qu(),
      "useLocation() may be used only in the context of a <Router> component.",
    ),
    D.useContext(Bu).location
  );
}
var Dh =
  "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Rh(f) {
  D.useContext(Be).static || D.useLayoutEffect(f);
}
function ri() {
  let { isDataRoute: f } = D.useContext(qe);
  return f ? f0() : $v();
}
function $v() {
  _t(
    qu(),
    "useNavigate() may be used only in the context of a <Router> component.",
  );
  let f = D.useContext(qa),
    { basename: o, navigator: s } = D.useContext(Be),
    { matches: c } = D.useContext(qe),
    { pathname: d } = kl(),
    y = JSON.stringify(Ah(c)),
    b = D.useRef(!1);
  return (
    Rh(() => {
      b.current = !0;
    }),
    D.useCallback(
      (p, m = {}) => {
        if ((He(b.current, Dh), !b.current)) return;
        if (typeof p == "number") {
          s.go(p);
          return;
        }
        let _ = Oh(p, JSON.parse(y), d, m.relative === "path");
        (f == null &&
          o !== "/" &&
          (_.pathname = _.pathname === "/" ? o : ll([o, _.pathname])),
          (m.replace ? s.replace : s.push)(_, m.state, m));
      },
      [o, s, y, d, f],
    )
  );
}
D.createContext(null);
function Wv() {
  let { matches: f } = D.useContext(qe),
    o = f[f.length - 1];
  return o ? o.params : {};
}
function ju(f, { relative: o } = {}) {
  let { matches: s } = D.useContext(qe),
    { pathname: c } = kl(),
    d = JSON.stringify(Ah(s));
  return D.useMemo(() => Oh(f, JSON.parse(d), c, o === "path"), [f, d, c, o]);
}
function kv(f, o) {
  return Ch(f, o);
}
function Ch(f, o, s, c, d) {
  _t(
    qu(),
    "useRoutes() may be used only in the context of a <Router> component.",
  );
  let { navigator: y } = D.useContext(Be),
    { matches: b } = D.useContext(qe),
    O = b[b.length - 1],
    p = O ? O.params : {},
    m = O ? O.pathname : "/",
    _ = O ? O.pathnameBase : "/",
    R = O && O.route;
  {
    let L = (R && R.path) || "";
    Uh(
      m,
      !R || L.endsWith("*") || L.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${m}" (under <Route path="${L}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${L}"> to <Route path="${L === "/" ? "*" : `${L}/*`}">.`,
    );
  }
  let H = kl(),
    G;
  if (o) {
    let L = typeof o == "string" ? Ba(o) : o;
    (_t(
      _ === "/" || L.pathname?.startsWith(_),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${_}" but pathname "${L.pathname}" was given in the \`location\` prop.`,
    ),
      (G = L));
  } else G = H;
  let X = G.pathname || "/",
    w = X;
  if (_ !== "/") {
    let L = _.replace(/^\//, "").split("/");
    w = "/" + X.replace(/^\//, "").split("/").slice(L.length).join("/");
  }
  let B = Eh(f, { pathname: w });
  (He(
    R || B != null,
    `No routes matched location "${G.pathname}${G.search}${G.hash}" `,
  ),
    He(
      B == null ||
        B[B.length - 1].route.element !== void 0 ||
        B[B.length - 1].route.Component !== void 0 ||
        B[B.length - 1].route.lazy !== void 0,
      `Matched leaf route at location "${G.pathname}${G.search}${G.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`,
    ));
  let q = e0(
    B &&
      B.map((L) =>
        Object.assign({}, L, {
          params: Object.assign({}, p, L.params),
          pathname: ll([
            _,
            y.encodeLocation
              ? y.encodeLocation(
                  L.pathname.replace(/\?/g, "%3F").replace(/#/g, "%23"),
                ).pathname
              : L.pathname,
          ]),
          pathnameBase:
            L.pathnameBase === "/"
              ? _
              : ll([
                  _,
                  y.encodeLocation
                    ? y.encodeLocation(
                        L.pathnameBase
                          .replace(/\?/g, "%3F")
                          .replace(/#/g, "%23"),
                      ).pathname
                    : L.pathnameBase,
                ]),
        }),
      ),
    b,
    s,
    c,
    d,
  );
  return o && q
    ? D.createElement(
        Bu.Provider,
        {
          value: {
            location: {
              pathname: "/",
              search: "",
              hash: "",
              state: null,
              key: "default",
              ...G,
            },
            navigationType: "POP",
          },
        },
        q,
      )
    : q;
}
function Fv() {
  let f = i0(),
    o = Zv(f)
      ? `${f.status} ${f.statusText}`
      : f instanceof Error
        ? f.message
        : JSON.stringify(f),
    s = f instanceof Error ? f.stack : null,
    c = "rgba(200,200,200, 0.5)",
    d = { padding: "0.5rem", backgroundColor: c },
    y = { padding: "2px 4px", backgroundColor: c },
    b = null;
  return (
    console.error("Error handled by React Router default ErrorBoundary:", f),
    (b = D.createElement(
      D.Fragment,
      null,
      D.createElement("p", null, "💿 Hey developer 👋"),
      D.createElement(
        "p",
        null,
        "You can provide a way better UX than this when your app throws errors by providing your own ",
        D.createElement("code", { style: y }, "ErrorBoundary"),
        " or",
        " ",
        D.createElement("code", { style: y }, "errorElement"),
        " prop on your route.",
      ),
    )),
    D.createElement(
      D.Fragment,
      null,
      D.createElement("h2", null, "Unexpected Application Error!"),
      D.createElement("h3", { style: { fontStyle: "italic" } }, o),
      s ? D.createElement("pre", { style: d }, s) : null,
      b,
    )
  );
}
var Iv = D.createElement(Fv, null),
  Pv = class extends D.Component {
    constructor(f) {
      (super(f),
        (this.state = {
          location: f.location,
          revalidation: f.revalidation,
          error: f.error,
        }));
    }
    static getDerivedStateFromError(f) {
      return { error: f };
    }
    static getDerivedStateFromProps(f, o) {
      return o.location !== f.location ||
        (o.revalidation !== "idle" && f.revalidation === "idle")
        ? { error: f.error, location: f.location, revalidation: f.revalidation }
        : {
            error: f.error !== void 0 ? f.error : o.error,
            location: o.location,
            revalidation: f.revalidation || o.revalidation,
          };
    }
    componentDidCatch(f, o) {
      this.props.unstable_onError
        ? this.props.unstable_onError(f, o)
        : console.error(
            "React Router caught the following error during render",
            f,
          );
    }
    render() {
      return this.state.error !== void 0
        ? D.createElement(
            qe.Provider,
            { value: this.props.routeContext },
            D.createElement(Qc.Provider, {
              value: this.state.error,
              children: this.props.component,
            }),
          )
        : this.props.children;
    }
  };
function t0({ routeContext: f, match: o, children: s }) {
  let c = D.useContext(qa);
  return (
    c &&
      c.static &&
      c.staticContext &&
      (o.route.errorElement || o.route.ErrorBoundary) &&
      (c.staticContext._deepestRenderedBoundaryId = o.route.id),
    D.createElement(qe.Provider, { value: f }, s)
  );
}
function e0(f, o = [], s = null, c = null, d = null) {
  if (f == null) {
    if (!s) return null;
    if (s.errors) f = s.matches;
    else if (o.length === 0 && !s.initialized && s.matches.length > 0)
      f = s.matches;
    else return null;
  }
  let y = f,
    b = s?.errors;
  if (b != null) {
    let m = y.findIndex((_) => _.route.id && b?.[_.route.id] !== void 0);
    (_t(
      m >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(b).join(",")}`,
    ),
      (y = y.slice(0, Math.min(y.length, m + 1))));
  }
  let O = !1,
    p = -1;
  if (s)
    for (let m = 0; m < y.length; m++) {
      let _ = y[m];
      if (
        ((_.route.HydrateFallback || _.route.hydrateFallbackElement) && (p = m),
        _.route.id)
      ) {
        let { loaderData: R, errors: H } = s,
          G =
            _.route.loader &&
            !R.hasOwnProperty(_.route.id) &&
            (!H || H[_.route.id] === void 0);
        if (_.route.lazy || G) {
          ((O = !0), p >= 0 ? (y = y.slice(0, p + 1)) : (y = [y[0]]));
          break;
        }
      }
    }
  return y.reduceRight((m, _, R) => {
    let H,
      G = !1,
      X = null,
      w = null;
    s &&
      ((H = b && _.route.id ? b[_.route.id] : void 0),
      (X = _.route.errorElement || Iv),
      O &&
        (p < 0 && R === 0
          ? (Uh(
              "route-fallback",
              !1,
              "No `HydrateFallback` element provided to render during initial hydration",
            ),
            (G = !0),
            (w = null))
          : p === R &&
            ((G = !0), (w = _.route.hydrateFallbackElement || null))));
    let B = o.concat(y.slice(0, R + 1)),
      q = () => {
        let L;
        return (
          H
            ? (L = X)
            : G
              ? (L = w)
              : _.route.Component
                ? (L = D.createElement(_.route.Component, null))
                : _.route.element
                  ? (L = _.route.element)
                  : (L = m),
          D.createElement(t0, {
            match: _,
            routeContext: { outlet: m, matches: B, isDataRoute: s != null },
            children: L,
          })
        );
      };
    return s && (_.route.ErrorBoundary || _.route.errorElement || R === 0)
      ? D.createElement(Pv, {
          location: s.location,
          revalidation: s.revalidation,
          component: X,
          error: H,
          children: q(),
          routeContext: { outlet: null, matches: B, isDataRoute: !0 },
          unstable_onError: c,
        })
      : q();
  }, null);
}
function Zc(f) {
  return `${f} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function l0(f) {
  let o = D.useContext(qa);
  return (_t(o, Zc(f)), o);
}
function a0(f) {
  let o = D.useContext(ci);
  return (_t(o, Zc(f)), o);
}
function u0(f) {
  let o = D.useContext(qe);
  return (_t(o, Zc(f)), o);
}
function Vc(f) {
  let o = u0(f),
    s = o.matches[o.matches.length - 1];
  return (
    _t(
      s.route.id,
      `${f} can only be used on routes that contain a unique "id"`,
    ),
    s.route.id
  );
}
function n0() {
  return Vc("useRouteId");
}
function i0() {
  let f = D.useContext(Qc),
    o = a0("useRouteError"),
    s = Vc("useRouteError");
  return f !== void 0 ? f : o.errors?.[s];
}
function f0() {
  let { router: f } = l0("useNavigate"),
    o = Vc("useNavigate"),
    s = D.useRef(!1);
  return (
    Rh(() => {
      s.current = !0;
    }),
    D.useCallback(
      async (d, y = {}) => {
        (He(s.current, Dh),
          s.current &&
            (typeof d == "number"
              ? f.navigate(d)
              : await f.navigate(d, { fromRouteId: o, ...y })));
      },
      [f, o],
    )
  );
}
var dh = {};
function Uh(f, o, s) {
  !o && !dh[f] && ((dh[f] = !0), He(!1, s));
}
D.memo(c0);
function c0({ routes: f, future: o, state: s, unstable_onError: c }) {
  return Ch(f, void 0, s, c, o);
}
function Nu(f) {
  _t(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.",
  );
}
function r0({
  basename: f = "/",
  children: o = null,
  location: s,
  navigationType: c = "POP",
  navigator: d,
  static: y = !1,
}) {
  _t(
    !qu(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.",
  );
  let b = f.replace(/^\/*/, "/"),
    O = D.useMemo(
      () => ({ basename: b, navigator: d, static: y, future: {} }),
      [b, d, y],
    );
  typeof s == "string" && (s = Ba(s));
  let {
      pathname: p = "/",
      search: m = "",
      hash: _ = "",
      state: R = null,
      key: H = "default",
    } = s,
    G = D.useMemo(() => {
      let X = al(p, b);
      return X == null
        ? null
        : {
            location: { pathname: X, search: m, hash: _, state: R, key: H },
            navigationType: c,
          };
    }, [b, p, m, _, R, H, c]);
  return (
    He(
      G != null,
      `<Router basename="${b}"> is not able to match the URL "${p}${m}${_}" because it does not start with the basename, so the <Router> won't render anything.`,
    ),
    G == null
      ? null
      : D.createElement(
          Be.Provider,
          { value: O },
          D.createElement(Bu.Provider, { children: o, value: G }),
        )
  );
}
function o0({ children: f, location: o }) {
  return kv(Xc(f), o);
}
function Xc(f, o = []) {
  let s = [];
  return (
    D.Children.forEach(f, (c, d) => {
      if (!D.isValidElement(c)) return;
      let y = [...o, d];
      if (c.type === D.Fragment) {
        s.push.apply(s, Xc(c.props.children, y));
        return;
      }
      (_t(
        c.type === Nu,
        `[${typeof c.type == "string" ? c.type : c.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`,
      ),
        _t(
          !c.props.index || !c.props.children,
          "An index route cannot have child routes.",
        ));
      let b = {
        id: c.props.id || y.join("-"),
        caseSensitive: c.props.caseSensitive,
        element: c.props.element,
        Component: c.props.Component,
        index: c.props.index,
        path: c.props.path,
        middleware: c.props.middleware,
        loader: c.props.loader,
        action: c.props.action,
        hydrateFallbackElement: c.props.hydrateFallbackElement,
        HydrateFallback: c.props.HydrateFallback,
        errorElement: c.props.errorElement,
        ErrorBoundary: c.props.ErrorBoundary,
        hasErrorBoundary:
          c.props.hasErrorBoundary === !0 ||
          c.props.ErrorBoundary != null ||
          c.props.errorElement != null,
        shouldRevalidate: c.props.shouldRevalidate,
        handle: c.props.handle,
        lazy: c.props.lazy,
      };
      (c.props.children && (b.children = Xc(c.props.children, y)), s.push(b));
    }),
    s
  );
}
var ui = "get",
  ni = "application/x-www-form-urlencoded";
function oi(f) {
  return f != null && typeof f.tagName == "string";
}
function s0(f) {
  return oi(f) && f.tagName.toLowerCase() === "button";
}
function d0(f) {
  return oi(f) && f.tagName.toLowerCase() === "form";
}
function h0(f) {
  return oi(f) && f.tagName.toLowerCase() === "input";
}
function m0(f) {
  return !!(f.metaKey || f.altKey || f.ctrlKey || f.shiftKey);
}
function y0(f, o) {
  return f.button === 0 && (!o || o === "_self") && !m0(f);
}
var ai = null;
function v0() {
  if (ai === null)
    try {
      (new FormData(document.createElement("form"), 0), (ai = !1));
    } catch {
      ai = !0;
    }
  return ai;
}
var g0 = new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain",
]);
function jc(f) {
  return f != null && !g0.has(f)
    ? (He(
        !1,
        `"${f}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${ni}"`,
      ),
      null)
    : f;
}
function p0(f, o) {
  let s, c, d, y, b;
  if (d0(f)) {
    let O = f.getAttribute("action");
    ((c = O ? al(O, o) : null),
      (s = f.getAttribute("method") || ui),
      (d = jc(f.getAttribute("enctype")) || ni),
      (y = new FormData(f)));
  } else if (s0(f) || (h0(f) && (f.type === "submit" || f.type === "image"))) {
    let O = f.form;
    if (O == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>',
      );
    let p = f.getAttribute("formaction") || O.getAttribute("action");
    if (
      ((c = p ? al(p, o) : null),
      (s = f.getAttribute("formmethod") || O.getAttribute("method") || ui),
      (d =
        jc(f.getAttribute("formenctype")) ||
        jc(O.getAttribute("enctype")) ||
        ni),
      (y = new FormData(O, f)),
      !v0())
    ) {
      let { name: m, type: _, value: R } = f;
      if (_ === "image") {
        let H = m ? `${m}.` : "";
        (y.append(`${H}x`, "0"), y.append(`${H}y`, "0"));
      } else m && y.append(m, R);
    }
  } else {
    if (oi(f))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">',
      );
    ((s = ui), (c = null), (d = ni), (b = f));
  }
  return (
    y && d === "text/plain" && ((b = y), (y = void 0)),
    { action: c, method: s.toLowerCase(), encType: d, formData: y, body: b }
  );
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function wc(f, o) {
  if (f === !1 || f === null || typeof f > "u") throw new Error(o);
}
function S0(f, o, s) {
  let c =
    typeof f == "string"
      ? new URL(
          f,
          typeof window > "u"
            ? "server://singlefetch/"
            : window.location.origin,
        )
      : f;
  return (
    c.pathname === "/"
      ? (c.pathname = `_root.${s}`)
      : o && al(c.pathname, o) === "/"
        ? (c.pathname = `${o.replace(/\/$/, "")}/_root.${s}`)
        : (c.pathname = `${c.pathname.replace(/\/$/, "")}.${s}`),
    c
  );
}
async function b0(f, o) {
  if (f.id in o) return o[f.id];
  try {
    let s = await import(f.module);
    return ((o[f.id] = s), s);
  } catch (s) {
    return (
      console.error(
        `Error loading route module \`${f.module}\`, reloading page...`,
      ),
      console.error(s),
      window.__reactRouterContext && window.__reactRouterContext.isSpaMode,
      window.location.reload(),
      new Promise(() => {})
    );
  }
}
function E0(f) {
  return f == null
    ? !1
    : f.href == null
      ? f.rel === "preload" &&
        typeof f.imageSrcSet == "string" &&
        typeof f.imageSizes == "string"
      : typeof f.rel == "string" && typeof f.href == "string";
}
async function T0(f, o, s) {
  let c = await Promise.all(
    f.map(async (d) => {
      let y = o.routes[d.route.id];
      if (y) {
        let b = await b0(y, s);
        return b.links ? b.links() : [];
      }
      return [];
    }),
  );
  return _0(
    c
      .flat(1)
      .filter(E0)
      .filter((d) => d.rel === "stylesheet" || d.rel === "preload")
      .map((d) =>
        d.rel === "stylesheet"
          ? { ...d, rel: "prefetch", as: "style" }
          : { ...d, rel: "prefetch" },
      ),
  );
}
function hh(f, o, s, c, d, y) {
  let b = (p, m) => (s[m] ? p.route.id !== s[m].route.id : !0),
    O = (p, m) =>
      s[m].pathname !== p.pathname ||
      (s[m].route.path?.endsWith("*") && s[m].params["*"] !== p.params["*"]);
  return y === "assets"
    ? o.filter((p, m) => b(p, m) || O(p, m))
    : y === "data"
      ? o.filter((p, m) => {
          let _ = c.routes[p.route.id];
          if (!_ || !_.hasLoader) return !1;
          if (b(p, m) || O(p, m)) return !0;
          if (p.route.shouldRevalidate) {
            let R = p.route.shouldRevalidate({
              currentUrl: new URL(
                d.pathname + d.search + d.hash,
                window.origin,
              ),
              currentParams: s[0]?.params || {},
              nextUrl: new URL(f, window.origin),
              nextParams: p.params,
              defaultShouldRevalidate: !0,
            });
            if (typeof R == "boolean") return R;
          }
          return !0;
        })
      : [];
}
function z0(f, o, { includeHydrateFallback: s } = {}) {
  return A0(
    f
      .map((c) => {
        let d = o.routes[c.route.id];
        if (!d) return [];
        let y = [d.module];
        return (
          d.clientActionModule && (y = y.concat(d.clientActionModule)),
          d.clientLoaderModule && (y = y.concat(d.clientLoaderModule)),
          s &&
            d.hydrateFallbackModule &&
            (y = y.concat(d.hydrateFallbackModule)),
          d.imports && (y = y.concat(d.imports)),
          y
        );
      })
      .flat(1),
  );
}
function A0(f) {
  return [...new Set(f)];
}
function O0(f) {
  let o = {},
    s = Object.keys(f).sort();
  for (let c of s) o[c] = f[c];
  return o;
}
function _0(f, o) {
  let s = new Set();
  return (
    new Set(o),
    f.reduce((c, d) => {
      let y = JSON.stringify(O0(d));
      return (s.has(y) || (s.add(y), c.push({ key: y, link: d })), c);
    }, [])
  );
}
function xh() {
  let f = D.useContext(qa);
  return (
    wc(
      f,
      "You must render this element inside a <DataRouterContext.Provider> element",
    ),
    f
  );
}
function M0() {
  let f = D.useContext(ci);
  return (
    wc(
      f,
      "You must render this element inside a <DataRouterStateContext.Provider> element",
    ),
    f
  );
}
var Kc = D.createContext(void 0);
Kc.displayName = "FrameworkContext";
function Nh() {
  let f = D.useContext(Kc);
  return (
    wc(f, "You must render this element inside a <HydratedRouter> element"),
    f
  );
}
function D0(f, o) {
  let s = D.useContext(Kc),
    [c, d] = D.useState(!1),
    [y, b] = D.useState(!1),
    {
      onFocus: O,
      onBlur: p,
      onMouseEnter: m,
      onMouseLeave: _,
      onTouchStart: R,
    } = o,
    H = D.useRef(null);
  (D.useEffect(() => {
    if ((f === "render" && b(!0), f === "viewport")) {
      let w = (q) => {
          q.forEach((L) => {
            b(L.isIntersecting);
          });
        },
        B = new IntersectionObserver(w, { threshold: 0.5 });
      return (
        H.current && B.observe(H.current),
        () => {
          B.disconnect();
        }
      );
    }
  }, [f]),
    D.useEffect(() => {
      if (c) {
        let w = setTimeout(() => {
          b(!0);
        }, 100);
        return () => {
          clearTimeout(w);
        };
      }
    }, [c]));
  let G = () => {
      d(!0);
    },
    X = () => {
      (d(!1), b(!1));
    };
  return s
    ? f !== "intent"
      ? [y, H, {}]
      : [
          y,
          H,
          {
            onFocus: xu(O, G),
            onBlur: xu(p, X),
            onMouseEnter: xu(m, G),
            onMouseLeave: xu(_, X),
            onTouchStart: xu(R, G),
          },
        ]
    : [!1, H, {}];
}
function xu(f, o) {
  return (s) => {
    (f && f(s), s.defaultPrevented || o(s));
  };
}
function R0({ page: f, ...o }) {
  let { router: s } = xh(),
    c = D.useMemo(() => Eh(s.routes, f, s.basename), [s.routes, f, s.basename]);
  return c ? D.createElement(U0, { page: f, matches: c, ...o }) : null;
}
function C0(f) {
  let { manifest: o, routeModules: s } = Nh(),
    [c, d] = D.useState([]);
  return (
    D.useEffect(() => {
      let y = !1;
      return (
        T0(f, o, s).then((b) => {
          y || d(b);
        }),
        () => {
          y = !0;
        }
      );
    }, [f, o, s]),
    c
  );
}
function U0({ page: f, matches: o, ...s }) {
  let c = kl(),
    { manifest: d, routeModules: y } = Nh(),
    { basename: b } = xh(),
    { loaderData: O, matches: p } = M0(),
    m = D.useMemo(() => hh(f, o, p, d, c, "data"), [f, o, p, d, c]),
    _ = D.useMemo(() => hh(f, o, p, d, c, "assets"), [f, o, p, d, c]),
    R = D.useMemo(() => {
      if (f === c.pathname + c.search + c.hash) return [];
      let X = new Set(),
        w = !1;
      if (
        (o.forEach((q) => {
          let L = d.routes[q.route.id];
          !L ||
            !L.hasLoader ||
            ((!m.some(($) => $.route.id === q.route.id) &&
              q.route.id in O &&
              y[q.route.id]?.shouldRevalidate) ||
            L.hasClientLoader
              ? (w = !0)
              : X.add(q.route.id));
        }),
        X.size === 0)
      )
        return [];
      let B = S0(f, b, "data");
      return (
        w &&
          X.size > 0 &&
          B.searchParams.set(
            "_routes",
            o
              .filter((q) => X.has(q.route.id))
              .map((q) => q.route.id)
              .join(","),
          ),
        [B.pathname + B.search]
      );
    }, [b, O, c, d, m, o, f, y]),
    H = D.useMemo(() => z0(_, d), [_, d]),
    G = C0(_);
  return D.createElement(
    D.Fragment,
    null,
    R.map((X) =>
      D.createElement("link", {
        key: X,
        rel: "prefetch",
        as: "fetch",
        href: X,
        ...s,
      }),
    ),
    H.map((X) =>
      D.createElement("link", { key: X, rel: "modulepreload", href: X, ...s }),
    ),
    G.map(({ key: X, link: w }) =>
      D.createElement("link", { key: X, nonce: s.nonce, ...w }),
    ),
  );
}
function x0(...f) {
  return (o) => {
    f.forEach((s) => {
      typeof s == "function" ? s(o) : s != null && (s.current = o);
    });
  };
}
var Hh =
  typeof window < "u" &&
  typeof window.document < "u" &&
  typeof window.document.createElement < "u";
try {
  Hh && (window.__reactRouterVersion = "7.9.5");
} catch {}
function N0({ basename: f, children: o, window: s }) {
  let c = D.useRef();
  c.current == null && (c.current = bv({ window: s, v5Compat: !0 }));
  let d = c.current,
    [y, b] = D.useState({ action: d.action, location: d.location }),
    O = D.useCallback(
      (p) => {
        D.startTransition(() => b(p));
      },
      [b],
    );
  return (
    D.useLayoutEffect(() => d.listen(O), [d, O]),
    D.createElement(r0, {
      basename: f,
      children: o,
      location: y.location,
      navigationType: y.action,
      navigator: d,
    })
  );
}
var Bh = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  Jc = D.forwardRef(function (
    {
      onClick: o,
      discover: s = "render",
      prefetch: c = "none",
      relative: d,
      reloadDocument: y,
      replace: b,
      state: O,
      target: p,
      to: m,
      preventScrollReset: _,
      viewTransition: R,
      ...H
    },
    G,
  ) {
    let { basename: X } = D.useContext(Be),
      w = typeof m == "string" && Bh.test(m),
      B,
      q = !1;
    if (typeof m == "string" && w && ((B = m), Hh))
      try {
        let Mt = new URL(window.location.href),
          ae = m.startsWith("//") ? new URL(Mt.protocol + m) : new URL(m),
          ue = al(ae.pathname, X);
        ae.origin === Mt.origin && ue != null
          ? (m = ue + ae.search + ae.hash)
          : (q = !0);
      } catch {
        He(
          !1,
          `<Link to="${m}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`,
        );
      }
    let L = Jv(m, { relative: d }),
      [$, dt, ct] = D0(c, H),
      Tt = j0(m, {
        replace: b,
        state: O,
        target: p,
        preventScrollReset: _,
        relative: d,
        viewTransition: R,
      });
    function k(Mt) {
      (o && o(Mt), Mt.defaultPrevented || Tt(Mt));
    }
    let jt = D.createElement("a", {
      ...H,
      ...ct,
      href: B || L,
      onClick: q || y ? o : k,
      ref: x0(G, dt),
      target: p,
      "data-discover": !w && s === "render" ? "true" : void 0,
    });
    return $ && !w
      ? D.createElement(D.Fragment, null, jt, D.createElement(R0, { page: L }))
      : jt;
  });
Jc.displayName = "Link";
var H0 = D.forwardRef(function (
  {
    "aria-current": o = "page",
    caseSensitive: s = !1,
    className: c = "",
    end: d = !1,
    style: y,
    to: b,
    viewTransition: O,
    children: p,
    ...m
  },
  _,
) {
  let R = ju(b, { relative: m.relative }),
    H = kl(),
    G = D.useContext(ci),
    { navigator: X, basename: w } = D.useContext(Be),
    B = G != null && Q0(R) && O === !0,
    q = X.encodeLocation ? X.encodeLocation(R).pathname : R.pathname,
    L = H.pathname,
    $ =
      G && G.navigation && G.navigation.location
        ? G.navigation.location.pathname
        : null;
  (s ||
    ((L = L.toLowerCase()),
    ($ = $ ? $.toLowerCase() : null),
    (q = q.toLowerCase())),
    $ && w && ($ = al($, w) || $));
  const dt = q !== "/" && q.endsWith("/") ? q.length - 1 : q.length;
  let ct = L === q || (!d && L.startsWith(q) && L.charAt(dt) === "/"),
    Tt =
      $ != null &&
      ($ === q || (!d && $.startsWith(q) && $.charAt(q.length) === "/")),
    k = { isActive: ct, isPending: Tt, isTransitioning: B },
    jt = ct ? o : void 0,
    Mt;
  typeof c == "function"
    ? (Mt = c(k))
    : (Mt = [
        c,
        ct ? "active" : null,
        Tt ? "pending" : null,
        B ? "transitioning" : null,
      ]
        .filter(Boolean)
        .join(" "));
  let ae = typeof y == "function" ? y(k) : y;
  return D.createElement(
    Jc,
    {
      ...m,
      "aria-current": jt,
      className: Mt,
      ref: _,
      style: ae,
      to: b,
      viewTransition: O,
    },
    typeof p == "function" ? p(k) : p,
  );
});
H0.displayName = "NavLink";
var B0 = D.forwardRef(
  (
    {
      discover: f = "render",
      fetcherKey: o,
      navigate: s,
      reloadDocument: c,
      replace: d,
      state: y,
      method: b = ui,
      action: O,
      onSubmit: p,
      relative: m,
      preventScrollReset: _,
      viewTransition: R,
      ...H
    },
    G,
  ) => {
    let X = G0(),
      w = X0(O, { relative: m }),
      B = b.toLowerCase() === "get" ? "get" : "post",
      q = typeof O == "string" && Bh.test(O),
      L = ($) => {
        if ((p && p($), $.defaultPrevented)) return;
        $.preventDefault();
        let dt = $.nativeEvent.submitter,
          ct = dt?.getAttribute("formmethod") || b;
        X(dt || $.currentTarget, {
          fetcherKey: o,
          method: ct,
          navigate: s,
          replace: d,
          state: y,
          relative: m,
          preventScrollReset: _,
          viewTransition: R,
        });
      };
    return D.createElement("form", {
      ref: G,
      method: B,
      action: w,
      onSubmit: c ? p : L,
      ...H,
      "data-discover": !q && f === "render" ? "true" : void 0,
    });
  },
);
B0.displayName = "Form";
function q0(f) {
  return `${f} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function qh(f) {
  let o = D.useContext(qa);
  return (_t(o, q0(f)), o);
}
function j0(
  f,
  {
    target: o,
    replace: s,
    state: c,
    preventScrollReset: d,
    relative: y,
    viewTransition: b,
  } = {},
) {
  let O = ri(),
    p = kl(),
    m = ju(f, { relative: y });
  return D.useCallback(
    (_) => {
      if (y0(_, o)) {
        _.preventDefault();
        let R = s !== void 0 ? s : Hu(p) === Hu(m);
        O(f, {
          replace: R,
          state: c,
          preventScrollReset: d,
          relative: y,
          viewTransition: b,
        });
      }
    },
    [p, O, m, s, c, o, f, d, y, b],
  );
}
var Y0 = 0,
  L0 = () => `__${String(++Y0)}__`;
function G0() {
  let { router: f } = qh("useSubmit"),
    { basename: o } = D.useContext(Be),
    s = n0();
  return D.useCallback(
    async (c, d = {}) => {
      let { action: y, method: b, encType: O, formData: p, body: m } = p0(c, o);
      if (d.navigate === !1) {
        let _ = d.fetcherKey || L0();
        await f.fetch(_, s, d.action || y, {
          preventScrollReset: d.preventScrollReset,
          formData: p,
          body: m,
          formMethod: d.method || b,
          formEncType: d.encType || O,
          flushSync: d.flushSync,
        });
      } else
        await f.navigate(d.action || y, {
          preventScrollReset: d.preventScrollReset,
          formData: p,
          body: m,
          formMethod: d.method || b,
          formEncType: d.encType || O,
          replace: d.replace,
          state: d.state,
          fromRouteId: s,
          flushSync: d.flushSync,
          viewTransition: d.viewTransition,
        });
    },
    [f, o, s],
  );
}
function X0(f, { relative: o } = {}) {
  let { basename: s } = D.useContext(Be),
    c = D.useContext(qe);
  _t(c, "useFormAction must be used inside a RouteContext");
  let [d] = c.matches.slice(-1),
    y = { ...ju(f || ".", { relative: o }) },
    b = kl();
  if (f == null) {
    y.search = b.search;
    let O = new URLSearchParams(y.search),
      p = O.getAll("index");
    if (p.some((_) => _ === "")) {
      (O.delete("index"),
        p.filter((R) => R).forEach((R) => O.append("index", R)));
      let _ = O.toString();
      y.search = _ ? `?${_}` : "";
    }
  }
  return (
    (!f || f === ".") &&
      d.route.index &&
      (y.search = y.search ? y.search.replace(/^\?/, "?index&") : "?index"),
    s !== "/" && (y.pathname = y.pathname === "/" ? s : ll([s, y.pathname])),
    Hu(y)
  );
}
function Q0(f, { relative: o } = {}) {
  let s = D.useContext(Mh);
  _t(
    s != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?",
  );
  let { basename: c } = qh("useViewTransitionState"),
    d = ju(f, { relative: o });
  if (!s.isTransitioning) return !1;
  let y = al(s.currentLocation.pathname, c) || s.currentLocation.pathname,
    b = al(s.nextLocation.pathname, c) || s.nextLocation.pathname;
  return ii(d.pathname, b) != null || ii(d.pathname, y) != null;
}
const Z0 = (f) => ({ type: "ADD", payload: f }),
  V0 = (f) => ({ type: "DEL", payload: f }),
  w0 = (f) => ({ type: "UPDATE", payload: f });
var Yc = { exports: {} },
  Lc = {};
/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var mh;
function K0() {
  if (mh) return Lc;
  mh = 1;
  var f = fi();
  function o(p, m) {
    return (p === m && (p !== 0 || 1 / p === 1 / m)) || (p !== p && m !== m);
  }
  var s = typeof Object.is == "function" ? Object.is : o,
    c = f.useSyncExternalStore,
    d = f.useRef,
    y = f.useEffect,
    b = f.useMemo,
    O = f.useDebugValue;
  return (
    (Lc.useSyncExternalStoreWithSelector = function (p, m, _, R, H) {
      var G = d(null);
      if (G.current === null) {
        var X = { hasValue: !1, value: null };
        G.current = X;
      } else X = G.current;
      G = b(
        function () {
          function B(ct) {
            if (!q) {
              if (
                ((q = !0), (L = ct), (ct = R(ct)), H !== void 0 && X.hasValue)
              ) {
                var Tt = X.value;
                if (H(Tt, ct)) return ($ = Tt);
              }
              return ($ = ct);
            }
            if (((Tt = $), s(L, ct))) return Tt;
            var k = R(ct);
            return H !== void 0 && H(Tt, k)
              ? ((L = ct), Tt)
              : ((L = ct), ($ = k));
          }
          var q = !1,
            L,
            $,
            dt = _ === void 0 ? null : _;
          return [
            function () {
              return B(m());
            },
            dt === null
              ? void 0
              : function () {
                  return B(dt());
                },
          ];
        },
        [m, _, R, H],
      );
      var w = c(p, G[0], G[1]);
      return (
        y(
          function () {
            ((X.hasValue = !0), (X.value = w));
          },
          [w],
        ),
        O(w),
        w
      );
    }),
    Lc
  );
}
var yh;
function J0() {
  return (yh || ((yh = 1), (Yc.exports = K0())), Yc.exports);
}
var $0 = J0();
function W0(f) {
  f();
}
function k0() {
  let f = null,
    o = null;
  return {
    clear() {
      ((f = null), (o = null));
    },
    notify() {
      W0(() => {
        let s = f;
        for (; s; ) (s.callback(), (s = s.next));
      });
    },
    get() {
      const s = [];
      let c = f;
      for (; c; ) (s.push(c), (c = c.next));
      return s;
    },
    subscribe(s) {
      let c = !0;
      const d = (o = { callback: s, next: null, prev: o });
      return (
        d.prev ? (d.prev.next = d) : (f = d),
        function () {
          !c ||
            f === null ||
            ((c = !1),
            d.next ? (d.next.prev = d.prev) : (o = d.prev),
            d.prev ? (d.prev.next = d.next) : (f = d.next));
        }
      );
    },
  };
}
var vh = { notify() {}, get: () => [] };
function F0(f, o) {
  let s,
    c = vh,
    d = 0,
    y = !1;
  function b(w) {
    _();
    const B = c.subscribe(w);
    let q = !1;
    return () => {
      q || ((q = !0), B(), R());
    };
  }
  function O() {
    c.notify();
  }
  function p() {
    X.onStateChange && X.onStateChange();
  }
  function m() {
    return y;
  }
  function _() {
    (d++, s || ((s = f.subscribe(p)), (c = k0())));
  }
  function R() {
    (d--, s && d === 0 && (s(), (s = void 0), c.clear(), (c = vh)));
  }
  function H() {
    y || ((y = !0), _());
  }
  function G() {
    y && ((y = !1), R());
  }
  const X = {
    addNestedSub: b,
    notifyNestedSubs: O,
    handleChangeWrapper: p,
    isSubscribed: m,
    trySubscribe: H,
    tryUnsubscribe: G,
    getListeners: () => c,
  };
  return X;
}
var I0 = () =>
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  P0 = I0(),
  t1 = () => typeof navigator < "u" && navigator.product === "ReactNative",
  e1 = t1(),
  l1 = () => (P0 || e1 ? D.useLayoutEffect : D.useEffect),
  a1 = l1(),
  u1 = Symbol.for("react-redux-context"),
  n1 = typeof globalThis < "u" ? globalThis : {};
function i1() {
  if (!D.createContext) return {};
  const f = (n1[u1] ??= new Map());
  let o = f.get(D.createContext);
  return (o || ((o = D.createContext(null)), f.set(D.createContext, o)), o);
}
var Rl = i1();
function f1(f) {
  const { children: o, context: s, serverState: c, store: d } = f,
    y = D.useMemo(() => {
      const p = F0(d);
      return {
        store: d,
        subscription: p,
        getServerState: c ? () => c : void 0,
      };
    }, [d, c]),
    b = D.useMemo(() => d.getState(), [d]);
  a1(() => {
    const { subscription: p } = y;
    return (
      (p.onStateChange = p.notifyNestedSubs),
      p.trySubscribe(),
      b !== d.getState() && p.notifyNestedSubs(),
      () => {
        (p.tryUnsubscribe(), (p.onStateChange = void 0));
      }
    );
  }, [y, b]);
  const O = s || Rl;
  return D.createElement(O.Provider, { value: y }, o);
}
var c1 = f1;
function $c(f = Rl) {
  return function () {
    return D.useContext(f);
  };
}
var jh = $c();
function Yh(f = Rl) {
  const o = f === Rl ? jh : $c(f),
    s = () => {
      const { store: c } = o();
      return c;
    };
  return (Object.assign(s, { withTypes: () => s }), s);
}
var r1 = Yh();
function o1(f = Rl) {
  const o = f === Rl ? r1 : Yh(f),
    s = () => o().dispatch;
  return (Object.assign(s, { withTypes: () => s }), s);
}
var Wc = o1(),
  s1 = (f, o) => f === o;
function d1(f = Rl) {
  const o = f === Rl ? jh : $c(f),
    s = (c, d = {}) => {
      const { equalityFn: y = s1 } =
          typeof d == "function" ? { equalityFn: d } : d,
        b = o(),
        { store: O, subscription: p, getServerState: m } = b;
      D.useRef(!0);
      const _ = D.useCallback(
          {
            [c.name](H) {
              return c(H);
            },
          }[c.name],
          [c],
        ),
        R = $0.useSyncExternalStoreWithSelector(
          p.addNestedSub,
          O.getState,
          m || O.getState,
          _,
          y,
        );
      return (D.useDebugValue(R), R);
    };
  return (Object.assign(s, { withTypes: () => s }), s);
}
var kc = d1();
function h1() {
  const f = Wc();
  var o = kc((d) => d.students);
  function s(d) {
    f(V0(d));
  }
  const c = ri();
  return et.jsxs("div", {
    style: { width: "100vw", height: "auto" },
    children: [
      et.jsx("div", {
        style: { display: "flex", flexWrap: "wrap", flexDirection: "row" },
        children: o.map((d, y) =>
          et.jsxs(
            "div",
            {
              style: {
                border: "1px solid black",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                margin: "10px",
                padding: "10px",
                width: "20vw",
                height: "30vw",
                color: "white",
                textAlign: "center",
              },
              children: [
                et.jsxs(Jc, {
                  to: `/market/${d.id}`,
                  color: "white",
                  style: { textDecoration: "none", color: "white" },
                  children: [
                    et.jsx("h2", { children: d.name }),
                    et.jsx("img", {
                      src: d.img,
                      alt: d.name,
                      className: "imgs",
                    }),
                    et.jsxs("p", { children: ["Price: $", d.prix] }),
                    et.jsx("div", { children: " " }),
                  ],
                }),
                et.jsx("button", {
                  onClick: () => {
                    s(d.id);
                  },
                  children: "supprimer",
                }),
              ],
            },
            y,
          ),
        ),
      }),
      et.jsx("button", {
        onClick: () => {
          c("/ADD");
        },
        children: "ajoute ",
      }),
    ],
  });
}
function gh() {
  const f = Wc(),
    o = ri(),
    { id: s } = Wv(),
    d = kc((p) => p.students).find((p) => p.id == s),
    [y, b] = D.useState({
      name: d?.name || "",
      prix: d?.prix || "",
      img: d?.img || "",
    });
  if (!d) return et.jsx("h2", { children: "Student not found" });
  function O() {
    (f(w0({ id: d.id, ...y })), o("/"));
  }
  return et.jsxs("div", {
    width: "100vw",
    style: { textAlign: "center" },
    children: [
      et.jsx("h1", { width: "100vw", children: y.name }),
      et.jsx("img", { src: y.img, alt: y.name, width: "200" }),
      et.jsxs("p", { children: ["Price: $", y.prix] }),
      et.jsx("input", {
        type: "text",
        value: y.name,
        onChange: (p) => b({ ...y, name: p.target.value }),
      }),
      et.jsx("div", {
        children: et.jsx("input", {
          type: "number",
          value: y.prix,
          onChange: (p) => b({ ...y, prix: p.target.value }),
        }),
      }),
      et.jsx("button", { onClick: O, children: "Update" }),
    ],
  });
}
function m1() {
  const [f, o] = D.useState({ id: "", name: "" }),
    s = ri(),
    c = kc((O) => O.students),
    d = Wc(),
    y = c.length + 1;
  function b() {
    const O = { ...f, id: y };
    (d(Z0(O)), s("/"));
  }
  return et.jsxs("div", {
    children: [
      et.jsx("input", {
        type: "text",
        value: f.name,
        onChange: (O) => o({ ...f, name: O.target.value }),
        placeholder: "name",
      }),
      et.jsx("input", {
        type: "number",
        value: f.prix,
        onChange: (O) => o({ ...f, prix: O.target.value }),
        placeholder: "prix",
      }),
      et.jsx("input", {
        type: "text",
        value: f.img,
        onChange: (O) => o({ ...f, img: O.target.value }),
        placeholder: "img url",
      }),
      et.jsx("button", { onClick: b, children: "ajouter" }),
    ],
  });
}
function y1() {
  return et.jsxs("div", {
    children: [
      et.jsx("h1", {
        style: { backgroundColor: "black", color: "white" },
        children: "ACHRAF Fergal",
      }),
      et.jsxs(o0, {
        children: [
          et.jsx(Nu, { path: "/", element: et.jsx(h1, {}) }),
          et.jsx(Nu, { path: "/up/:id", element: et.jsx(gh, {}) }),
          et.jsx(Nu, { path: "/ADD", element: et.jsx(m1, {}) }),
          et.jsx(Nu, { path: "/market/:id", element: et.jsx(gh, {}) }),
        ],
      }),
    ],
  });
}
function Re(f) {
  return `Minified Redux error #${f}; visit https://redux.js.org/Errors?code=${f} for the full message or use the non-minified dev environment for full errors. `;
}
var v1 = (typeof Symbol == "function" && Symbol.observable) || "@@observable",
  ph = v1,
  Sh = () => Math.random().toString(36).substring(7).split("").join("."),
  g1 = { INIT: `@@redux/INIT${Sh()}`, REPLACE: `@@redux/REPLACE${Sh()}` },
  bh = g1;
function p1(f) {
  if (typeof f != "object" || f === null) return !1;
  let o = f;
  for (; Object.getPrototypeOf(o) !== null; ) o = Object.getPrototypeOf(o);
  return Object.getPrototypeOf(f) === o || Object.getPrototypeOf(f) === null;
}
function S1(f, o, s) {
  if (typeof f != "function") throw new Error(Re(2));
  let c = f,
    d = o,
    y = new Map(),
    b = y,
    O = 0,
    p = !1;
  function m() {
    b === y &&
      ((b = new Map()),
      y.forEach((B, q) => {
        b.set(q, B);
      }));
  }
  function _() {
    if (p) throw new Error(Re(3));
    return d;
  }
  function R(B) {
    if (typeof B != "function") throw new Error(Re(4));
    if (p) throw new Error(Re(5));
    let q = !0;
    m();
    const L = O++;
    return (
      b.set(L, B),
      function () {
        if (q) {
          if (p) throw new Error(Re(6));
          ((q = !1), m(), b.delete(L), (y = null));
        }
      }
    );
  }
  function H(B) {
    if (!p1(B)) throw new Error(Re(7));
    if (typeof B.type > "u") throw new Error(Re(8));
    if (typeof B.type != "string") throw new Error(Re(17));
    if (p) throw new Error(Re(9));
    try {
      ((p = !0), (d = c(d, B)));
    } finally {
      p = !1;
    }
    return (
      (y = b).forEach((L) => {
        L();
      }),
      B
    );
  }
  function G(B) {
    if (typeof B != "function") throw new Error(Re(10));
    ((c = B), H({ type: bh.REPLACE }));
  }
  function X() {
    const B = R;
    return {
      subscribe(q) {
        if (typeof q != "object" || q === null) throw new Error(Re(11));
        function L() {
          const dt = q;
          dt.next && dt.next(_());
        }
        return (L(), { unsubscribe: B(L) });
      },
      [ph]() {
        return this;
      },
    };
  }
  return (
    H({ type: bh.INIT }),
    { dispatch: H, subscribe: R, getState: _, replaceReducer: G, [ph]: X }
  );
}
const b1 = {
  students: [
    {
      id: 1,
      name: "HP  Gaming Laptop",
      prix: 100,
      img: "https://tse2.mm.bing.net/th/id/OIP.JxdhvWVhaKIreLLkUfJzEAAAAA?pid=ImgDet&w=159&h=159&c=7&o=7&rm=3",
    },
    {
      id: 2,
      name: "HP Victus Gaming Laptop",
      prix: 200,
      img: "https://tse1.mm.bing.net/th/id/OIP.UEOAnerMa2WIrsyYev9BQgAAAA?pid=ImgDet&w=159&h=119&c=7&o=7&rm=3",
    },
    {
      id: 3,
      name: "Acer Chromebook ",
      prix: 300,
      img: "https://tse3.mm.bing.net/th/id/OIP.HtmsOvARU9-KbwdBTMpF9AAAAA?pid=ImgDet&w=150&h=150&c=7&o=7&rm=3",
    },
    {
      id: 4,
      name: "PC Portable - HUAWEI",
      prix: 400,
      img: "https://cdn.openart.ai/stable_diffusion/f9e1c56582546681ed4351f0c90d471c4af99408_2000x2000.webp",
    },
    {
      id: 5,
      name: "Lenovo IdeaPad 3 Laptop",
      prix: 500,
      img: "https://cdn.openart.ai/stable_diffusion/134a894767c2d311a5fe00284095484d1f80cd2e_2000x2000.webp",
    },
  ],
};
function E1(f = b1, o) {
  switch (o.type) {
    case "ADD":
      return { ...f, students: [...f.students, o.payload] };
    case "DEL":
      return { ...f, students: f.students.filter((s) => s.id !== o.payload) };
    case "UPDATE":
      return {
        ...f,
        students: f.students.map((s) =>
          s.id === o.payload.id ? o.payload : s,
        ),
      };
    default:
      return f;
  }
}
const T1 = S1(E1),
  z1 = Sv.createRoot(document.getElementById("root"));
z1.render(
  et.jsx(N0, { children: et.jsx(c1, { store: T1, children: et.jsx(y1, {}) }) }),
);
