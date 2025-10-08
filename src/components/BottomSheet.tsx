// BottomSheet.tsx
import React, { forwardRef, useMemo, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import BottomSheetLib, {
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

type BottomSheetProps = {
  children: React.ReactNode;
  snapPoints?: (string | number)[]; // e.g. ["25%", "50%", "90%"]
  initialIndex?: number; // default = -1 (closed)
  enablePanDownToClose?: boolean;
  onChange?: (index: number) => void;
};

export type BottomSheetRef = BottomSheetLib;

const BottomSheet = forwardRef<BottomSheetRef, BottomSheetProps>(
  (
    {
      children,
      snapPoints = ['50%'],
      initialIndex = -1,
      enablePanDownToClose = true,
      onChange,
    },
    ref
  ) => {
    // memoize snapPoints
    const memoizedSnapPoints = useMemo(() => snapPoints, [snapPoints]);

    // custom backdrop
    const renderBackdrop = useCallback(
      (props: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop
          {...props}
          disappearsOnIndex={-1}
          appearsOnIndex={0}
        />
      ),
      []
    );

    return (
        <GestureHandlerRootView>
      <BottomSheetLib
        ref={ref}
        index={initialIndex}
        snapPoints={memoizedSnapPoints}
        backdropComponent={renderBackdrop}
        enablePanDownToClose={enablePanDownToClose}
        onChange={onChange}
      >
        <View style={styles.contentContainer}>{children}</View>
      </BottomSheetLib>
      </GestureHandlerRootView>
    );
  }
);

export default BottomSheet;

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    padding: 16,
  },
});
