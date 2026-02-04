import React, { FC } from 'react';
import { Image, Text, useColorScheme, View } from 'react-native';
import { LeaderboardItemType } from 'common/types';
import { getColorSchemeType } from 'styles/globals';
import getStyles from './styles';

interface IProps {
  item: LeaderboardItemType;
}

const LeaderboardCard: FC<IProps> = ({ item }: IProps) => {
  const colorScheme = useColorScheme();
  const ColorSchemeType = getColorSchemeType(colorScheme);
  const styles = getStyles(ColorSchemeType);

  return (
    <View style={styles.container}>
      <View style={styles.userContainer}>
        <View style={styles.positionContainer}>
          <Text style={[styles.regularText, item.isCurrentAccount && styles.currentAccount]}>
            {item.position}
          </Text>
        </View>

        <Image style={styles.avatar} source={{ uri: item.image }} />
        <View style={styles.usernameContainer}>
          <Text style={[styles.semiboldText, item.isCurrentAccount && styles.currentAccount]}>
            {item.firstName} {item.lastName}
          </Text>
        </View>
      </View>
      <View>
        <Text style={styles.regularText}>{item.score} gg</Text>
      </View>
    </View>
  );
};

export default LeaderboardCard;
